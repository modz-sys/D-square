package com.idsquare.firststep;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.provider.Settings;
import android.util.Base64;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** Bridge between the web app and Android: bank SMS, per-app usage, installed apps, app launch, background limit alerts. */
@CapacitorPlugin(
        name = "DeviceBridge",
        permissions = {@Permission(alias = "sms", strings = {Manifest.permission.READ_SMS})})
public class DeviceBridgePlugin extends Plugin {

    // ---------- SMS ----------
    @PluginMethod
    public void smsStatus(PluginCall call) {
        JSObject r = new JSObject();
        r.put("granted", getPermissionState("sms") == PermissionState.GRANTED);
        call.resolve(r);
    }

    @PluginMethod
    public void smsRequest(PluginCall call) {
        if (getPermissionState("sms") == PermissionState.GRANTED) {
            smsStatus(call);
            return;
        }
        requestPermissionForAlias("sms", call, "smsCallback");
    }

    @PermissionCallback
    private void smsCallback(PluginCall call) {
        smsStatus(call);
    }

    @PluginMethod
    public void readSms(PluginCall call) {
        if (getPermissionState("sms") != PermissionState.GRANTED) {
            call.reject("SMS permission not granted");
            return;
        }
        long since = call.getLong("since", 0L);
        int limit = call.getInt("limit", 800);
        JSArray out = new JSArray();
        Cursor c = null;
        try {
            c = getContext().getContentResolver().query(
                    Uri.parse("content://sms/inbox"),
                    new String[] {"_id", "address", "body", "date"},
                    "date > ?",
                    new String[] {String.valueOf(since)},
                    "date DESC LIMIT " + limit);
            while (c != null && c.moveToNext()) {
                JSObject o = new JSObject();
                o.put("id", c.getString(0));
                o.put("address", c.getString(1));
                o.put("body", c.getString(2));
                o.put("date", c.getLong(3));
                out.put(o);
            }
        } catch (Exception e) {
            call.reject("Could not read messages: " + e.getMessage());
            return;
        } finally {
            if (c != null) c.close();
        }
        JSObject r = new JSObject();
        r.put("messages", out);
        call.resolve(r);
    }

    // ---------- Usage ----------
    @PluginMethod
    public void usageStatus(PluginCall call) {
        JSObject r = new JSObject();
        r.put("granted", UsageHelper.hasAccess(getContext()));
        call.resolve(r);
    }

    @PluginMethod
    public void usageSettings(PluginCall call) {
        Intent i = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
        call.resolve();
    }

    @PluginMethod
    public void usageForDay(PluginCall call) {
        Context ctx = getContext();
        if (!UsageHelper.hasAccess(ctx)) {
            call.reject("Usage access not granted");
            return;
        }
        String date = call.getString("date");
        if (date == null) {
            call.reject("date is required");
            return;
        }
        long[] range = UsageHelper.dayRange(date);
        Map<String, Long> usage = UsageHelper.userApps(ctx, range[0], range[1]);
        final List<JSObject> rows = new ArrayList<>();
        for (Map.Entry<String, Long> en : usage.entrySet()) {
            long minutes = Math.round(en.getValue() / 60000.0);
            if (minutes < 1) continue;
            JSObject o = new JSObject();
            o.put("pkg", en.getKey());
            o.put("name", UsageHelper.label(ctx, en.getKey()));
            o.put("minutes", minutes);
            rows.add(o);
        }
        Collections.sort(rows, new Comparator<JSObject>() {
            @Override
            public int compare(JSObject a, JSObject b) {
                return Long.compare(b.optLong("minutes"), a.optLong("minutes"));
            }
        });
        JSArray arr = new JSArray();
        for (JSObject o : rows) arr.put(o);
        JSObject r = new JSObject();
        r.put("apps", arr);
        call.resolve(r);
    }

    @PluginMethod
    public void setLimits(PluginCall call) {
        Context c = getContext();
        c.getSharedPreferences("fs_limits", Context.MODE_PRIVATE).edit().putString("json", call.getData().toString()).apply();
        LimitWorker.schedule(c);
        call.resolve();
    }

    // ---------- Installed apps ----------
    @PluginMethod
    public void listApps(PluginCall call) {
        PackageManager pm = getContext().getPackageManager();
        Intent main = new Intent(Intent.ACTION_MAIN, null);
        main.addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> found = pm.queryIntentActivities(main, 0);
        Set<String> seen = new HashSet<>();
        final List<JSObject> rows = new ArrayList<>();
        for (ResolveInfo ri : found) {
            String pkg = ri.activityInfo.packageName;
            if (!seen.add(pkg) || pkg.equals(getContext().getPackageName())) continue;
            JSObject o = new JSObject();
            o.put("pkg", pkg);
            o.put("name", ri.loadLabel(pm).toString());
            rows.add(o);
        }
        Collections.sort(rows, new Comparator<JSObject>() {
            @Override
            public int compare(JSObject a, JSObject b) {
                return a.optString("name").compareToIgnoreCase(b.optString("name"));
            }
        });
        JSArray arr = new JSArray();
        for (JSObject o : rows) arr.put(o);
        JSObject r = new JSObject();
        r.put("apps", arr);
        call.resolve(r);
    }

    @PluginMethod
    public void appIcon(PluginCall call) {
        String pkg = call.getString("pkg");
        if (pkg == null) {
            call.reject("pkg is required");
            return;
        }
        try {
            Drawable d = getContext().getPackageManager().getApplicationIcon(pkg);
            int size = 96;
            Bitmap b = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
            Canvas cv = new Canvas(b);
            d.setBounds(0, 0, size, size);
            d.draw(cv);
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            b.compress(Bitmap.CompressFormat.PNG, 100, bo);
            JSObject r = new JSObject();
            r.put("png", Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP));
            call.resolve(r);
        } catch (Exception e) {
            call.reject("No icon: " + e.getMessage());
        }
    }

    @PluginMethod
    public void launchApp(PluginCall call) {
        String pkg = call.getString("pkg");
        if (pkg == null) {
            call.reject("pkg is required");
            return;
        }
        Intent i = getContext().getPackageManager().getLaunchIntentForPackage(pkg);
        if (i == null) {
            call.reject("App is not installed");
            return;
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
        call.resolve();
    }
}
