package com.idsquare.firststep;

import android.app.AppOpsManager;
import android.app.usage.UsageEvents;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Process;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Map;

/** Reads per-app foreground time from Android's usage events (the same source Digital Wellbeing uses). */
final class UsageHelper {
    private UsageHelper() {}

    static boolean hasAccess(Context c) {
        AppOpsManager ops = (AppOpsManager) c.getSystemService(Context.APP_OPS_SERVICE);
        if (ops == null) return false;
        int mode;
        if (Build.VERSION.SDK_INT >= 29) {
            mode = ops.unsafeCheckOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), c.getPackageName());
        } else {
            mode = ops.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), c.getPackageName());
        }
        return mode == AppOpsManager.MODE_ALLOWED;
    }

    /** Start and end (ms) of a local calendar day given as yyyy-MM-dd. */
    static long[] dayRange(String ymd) {
        String[] p = ymd.split("-");
        Calendar cal = Calendar.getInstance();
        cal.set(Integer.parseInt(p[0]), Integer.parseInt(p[1]) - 1, Integer.parseInt(p[2]), 0, 0, 0);
        cal.set(Calendar.MILLISECOND, 0);
        long start = cal.getTimeInMillis();
        cal.add(Calendar.DAY_OF_MONTH, 1);
        return new long[] {start, cal.getTimeInMillis()};
    }

    static String label(Context c, String pkg) {
        try {
            PackageManager pm = c.getPackageManager();
            return pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0)).toString();
        } catch (Exception e) {
            return pkg;
        }
    }

    /** Foreground milliseconds per package for [start, end), only for apps that have a launcher icon. */
    static Map<String, Long> userApps(Context c, long start, long end) {
        Map<String, Long> res = new HashMap<>();
        UsageStatsManager um = (UsageStatsManager) c.getSystemService(Context.USAGE_STATS_SERVICE);
        if (um == null) return res;
        long limit = Math.min(end, System.currentTimeMillis());
        if (limit <= start) return res;
        UsageEvents events = um.queryEvents(start, limit);
        UsageEvents.Event e = new UsageEvents.Event();
        Map<String, Long> open = new HashMap<>();
        Map<String, Long> raw = new HashMap<>();
        while (events.hasNextEvent()) {
            events.getNextEvent(e);
            String pkg = e.getPackageName();
            int type = e.getEventType();
            if (type == UsageEvents.Event.ACTIVITY_RESUMED) {
                open.put(pkg, e.getTimeStamp());
            } else if (type == UsageEvents.Event.ACTIVITY_PAUSED) {
                Long st = open.remove(pkg);
                if (st != null) {
                    long d = e.getTimeStamp() - st;
                    if (d > 0) raw.put(pkg, (raw.containsKey(pkg) ? raw.get(pkg) : 0L) + d);
                }
            }
        }
        long cap = 4L * 3600L * 1000L;
        for (Map.Entry<String, Long> en : open.entrySet()) {
            long d = limit - en.getValue();
            if (d > 0 && d < cap) {
                String pkg = en.getKey();
                raw.put(pkg, (raw.containsKey(pkg) ? raw.get(pkg) : 0L) + d);
            }
        }
        PackageManager pm = c.getPackageManager();
        for (Map.Entry<String, Long> en : raw.entrySet()) {
            String pkg = en.getKey();
            if (pkg.equals(c.getPackageName()) || pkg.contains("systemui") || pkg.contains("launcher")) continue;
            if (pm.getLaunchIntentForPackage(pkg) == null) continue;
            res.put(pkg, en.getValue());
        }
        return res;
    }
}
