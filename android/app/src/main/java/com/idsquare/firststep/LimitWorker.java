package com.idsquare.firststep;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONObject;

/** Runs every 15 minutes, even when the app is closed, and notifies once per day when a usage limit is crossed. */
public class LimitWorker extends Worker {
    public LimitWorker(@NonNull Context context, @NonNull WorkerParameters params) {
        super(context, params);
    }

    static void schedule(Context c) {
        PeriodicWorkRequest req = new PeriodicWorkRequest.Builder(LimitWorker.class, 15, TimeUnit.MINUTES).build();
        WorkManager.getInstance(c).enqueueUniquePeriodicWork("fs_limits", ExistingPeriodicWorkPolicy.UPDATE, req);
    }

    @NonNull
    @Override
    public Result doWork() {
        Context c = getApplicationContext();
        try {
            if (!UsageHelper.hasAccess(c)) return Result.success();
            String js = c.getSharedPreferences("fs_limits", Context.MODE_PRIVATE).getString("json", null);
            if (js == null) return Result.success();
            JSONObject cfg = new JSONObject(js);
            String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
            long[] range = UsageHelper.dayRange(today);
            Map<String, Long> usage = UsageHelper.userApps(c, range[0], range[1]);

            SharedPreferences flags = c.getSharedPreferences("fs_notified", Context.MODE_PRIVATE);
            if (!today.equals(flags.getString("day", ""))) {
                flags.edit().clear().putString("day", today).apply();
            }

            long total = 0;
            for (Long v : usage.values()) total += v;
            int daily = cfg.optInt("daily", 0);
            if (daily > 0 && total / 60000L >= daily && !flags.getBoolean("all", false)) {
                notifyUser(c, 1, "Daily screen time limit reached", format(total / 60000L) + " used today. Limit " + format(daily) + ".");
                flags.edit().putBoolean("all", true).apply();
            }

            JSONArray apps = cfg.optJSONArray("apps");
            if (apps != null) {
                for (int i = 0; i < apps.length(); i++) {
                    JSONObject a = apps.getJSONObject(i);
                    String pkg = a.optString("pkg");
                    int lim = a.optInt("m", 0);
                    Long used = usage.get(pkg);
                    if (lim > 0 && used != null && used / 60000L >= lim && !flags.getBoolean(pkg, false)) {
                        String name = a.optString("n", pkg);
                        notifyUser(c, 100 + i, name + " limit reached", format(used / 60000L) + " used today. Limit " + format(lim) + ".");
                        flags.edit().putBoolean(pkg, true).apply();
                    }
                }
            }
        } catch (Exception ignored) {
            // Never crash the worker; try again in 15 minutes.
        }
        return Result.success();
    }

    private static String format(long minutes) {
        return minutes >= 60 ? (minutes / 60) + "h " + (minutes % 60) + "m" : minutes + "m";
    }

    private static void notifyUser(Context c, int id, String title, String text) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel("limits", "Usage limits", NotificationManager.IMPORTANCE_HIGH));
        }
        int icon = c.getResources().getIdentifier("ic_stat_icon", "drawable", c.getPackageName());
        if (icon == 0) icon = android.R.drawable.ic_dialog_info;
        Notification n = new NotificationCompat.Builder(c, "limits")
                .setSmallIcon(icon)
                .setContentTitle(title)
                .setContentText(text)
                .setAutoCancel(true)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .build();
        nm.notify(id, n);
    }
}
