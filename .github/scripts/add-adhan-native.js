/*
 * يضيف مشغّل الأذان الأصلي إلى مشروع أندرويد المولَّد أثناء البناء (يُشغَّل بعد: npx cap add android && npx cap sync android)
 * - منبه دقيق لكل أذان، ثم خدمة أمامية تشغّل الملف من res/raw على قناة «المنبه»
 * - أزرار الصوت تغيّر الدرجة فقط؛ الإيقاف بزر «إيقاف الأذان» في الإشعار أو داخل التطبيق
 */
'use strict';
const fs = require('fs');
const path = require('path');

const MAIN = path.join(process.cwd(), 'android', 'app', 'src', 'main');
const JAVA = path.join(MAIN, 'java', 'com', 'mihrab', 'islamic');
const MANIFEST = path.join(MAIN, 'AndroidManifest.xml');

function fail(msg) {
  console.error(`::error::${msg}`);
  process.exit(1);
}

const files = {};

files['MainActivity.java'] = `package com.mihrab.islamic;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(MihrabAdhanPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
`;

files['MihrabAdhanPlugin.java'] = `package com.mihrab.islamic;

import android.content.Intent;
import android.media.AudioManager;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "MihrabAdhan")
public class MihrabAdhanPlugin extends Plugin {
    static volatile boolean appVisible = false;

    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        appVisible = true;
        applyVolumeStream();
    }

    @Override
    protected void handleOnPause() {
        appVisible = false;
        super.handleOnPause();
    }

    private void applyVolumeStream() {
        if (getActivity() == null) return;
        final int stream = AdhanService.playing ? AudioManager.STREAM_ALARM : AudioManager.USE_DEFAULT_STREAM_TYPE;
        getActivity().runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (getActivity() != null) getActivity().setVolumeControlStream(stream);
            }
        });
    }

    @PluginMethod
    public void schedule(PluginCall call) {
        JSArray alarms = call.getArray("alarms");
        if (alarms == null) {
            call.reject("alarms missing");
            return;
        }
        if (AdhanScheduler.replace(getContext(), alarms.toString())) {
            call.resolve();
        } else {
            call.reject("exact alarms not allowed");
        }
    }

    @PluginMethod
    public void status(PluginCall call) {
        JSObject out = new JSObject();
        out.put("playing", AdhanService.playing);
        out.put("prayer", AdhanService.prayer);
        out.put("position", AdhanService.position());
        out.put("duration", AdhanService.duration());
        out.put("startedAt", AdhanService.startedAt);
        out.put("appVisible", appVisible);
        applyVolumeStream();
        call.resolve(out);
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getContext().stopService(new Intent(getContext(), AdhanService.class));
        AdhanService.playing = false;
        applyVolumeStream();
        call.resolve();
    }
}
`;

files['AdhanScheduler.java'] = `package com.mihrab.islamic;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

final class AdhanScheduler {
    private static final String PREFS = "mihrab_adhan";
    private static final String KEY = "alarms";

    private AdhanScheduler() {}

    private static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    private static PendingIntent pending(Context context, JSONObject alarm) {
        Intent intent = new Intent(context, AdhanAlarmReceiver.class);
        intent.putExtra("prayer", alarm.optString("prayer"));
        intent.putExtra("title", alarm.optString("title"));
        intent.putExtra("body", alarm.optString("body"));
        intent.putExtra("sound", alarm.optString("sound"));
        intent.putExtra("volume", alarm.optInt("volume", 80));
        intent.putExtra("at", alarm.optLong("at"));
        return PendingIntent.getBroadcast(context, alarm.optInt("id"), intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static boolean replace(Context context, String json) {
        cancelAll(context);
        prefs(context).edit().putString(KEY, json).apply();
        return setAll(context);
    }

    static void cancelAll(Context context) {
        AlarmManager manager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        try {
            JSONArray list = new JSONArray(prefs(context).getString(KEY, "[]"));
            for (int i = 0; i < list.length(); i++) {
                manager.cancel(pending(context, list.getJSONObject(i)));
            }
        } catch (JSONException e) {
            // قائمة تالفة: لا شيء لإلغائه
        }
        prefs(context).edit().remove(KEY).apply();
    }

    static boolean setAll(Context context) {
        AlarmManager manager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !manager.canScheduleExactAlarms()) return false;
        try {
            JSONArray list = new JSONArray(prefs(context).getString(KEY, "[]"));
            long now = System.currentTimeMillis();
            for (int i = 0; i < list.length(); i++) {
                JSONObject alarm = list.getJSONObject(i);
                long at = alarm.optLong("at");
                if (at <= now) continue;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pending(context, alarm));
                } else {
                    manager.setExact(AlarmManager.RTC_WAKEUP, at, pending(context, alarm));
                }
            }
            return true;
        } catch (JSONException e) {
            return false;
        } catch (SecurityException e) {
            return false;
        }
    }
}
`;

files['AdhanAlarmReceiver.java'] = `package com.mihrab.islamic;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import androidx.core.content.ContextCompat;

public class AdhanAlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        // التطبيق ظاهر: يشغّل الأذان بنفسه مع المؤذن المختار
        if (MihrabAdhanPlugin.appVisible) return;
        // منبه متأخر جداً (الهاتف كان مغلقاً أو تغيّرت الساعة): لا نؤذّن في غير الوقت
        if (System.currentTimeMillis() - intent.getLongExtra("at", 0L) > 10 * 60 * 1000L) return;
        Intent service = new Intent(context, AdhanService.class);
        service.putExtras(intent);
        ContextCompat.startForegroundService(context, service);
    }
}
`;

files['AdhanBootReceiver.java'] = `package com.mihrab.islamic;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class AdhanBootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(action) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)) {
            AdhanScheduler.setAll(context);
        }
    }
}
`;

files['AdhanService.java'] = `package com.mihrab.islamic;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import androidx.core.app.NotificationCompat;
import java.io.IOException;

public class AdhanService extends Service {
    private static final String ACTION_STOP = "com.mihrab.islamic.STOP_ADHAN";
    private static final String CHANNEL = "mihrab_adhan_playback_v1";
    private static final int NOTIFICATION_ID = 7701;
    private static final int DONE_ID = 7702;

    static volatile boolean playing = false;
    static volatile String prayer = "";
    static volatile long startedAt = 0L;
    private static MediaPlayer player;

    static synchronized int position() {
        return player != null && playing ? player.getCurrentPosition() : 0;
    }

    static synchronized int duration() {
        return player != null && playing ? player.getDuration() : 0;
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null || ACTION_STOP.equals(intent.getAction())) {
            stopSelf();
            return START_NOT_STICKY;
        }
        String title = intent.getStringExtra("title");
        String body = intent.getStringExtra("body");
        createChannel();

        Notification notification = build(title, body, true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(NOTIFICATION_ID, notification);
        }

        release();
        prayer = intent.getStringExtra("prayer");
        startedAt = System.currentTimeMillis();
        if (!play(intent.getStringExtra("sound"), intent.getIntExtra("volume", 80), title, body)) {
            finish(title, body);
        }
        return START_NOT_STICKY;
    }

    private boolean play(String sound, int volume, final String title, final String body) {
        AudioManager audio = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        // أثناء مكالمة نكتفي بالإشعار
        if (audio.getMode() != AudioManager.MODE_NORMAL) return false;

        int res = getResources().getIdentifier(sound, "raw", getPackageName());
        if (res == 0) res = getResources().getIdentifier("makkah_mulla", "raw", getPackageName());
        if (res == 0) return false;

        MediaPlayer next = new MediaPlayer();
        try {
            next.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build());
            next.setWakeMode(getApplicationContext(), PowerManager.PARTIAL_WAKE_LOCK);
            next.setDataSource(getApplicationContext(), Uri.parse("android.resource://" + getPackageName() + "/" + res));
            next.prepare();
        } catch (IOException e) {
            next.release();
            return false;
        } catch (RuntimeException e) {
            next.release();
            return false;
        }
        float level = Math.max(0, Math.min(100, volume)) / 100f;
        next.setVolume(level, level);
        next.setOnCompletionListener(new MediaPlayer.OnCompletionListener() {
            @Override
            public void onCompletion(MediaPlayer mp) {
                finish(title, body);
            }
        });
        audio.requestAudioFocus(null, AudioManager.STREAM_ALARM, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT);
        synchronized (AdhanService.class) {
            player = next;
            playing = true;
            next.start();
        }
        return true;
    }

    // انتهى الأذان: يبقى إشعار صامت عادي يمكن مسحه
    private void finish(String title, String body) {
        stopForeground(true);
        NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        manager.notify(DONE_ID, build(title, body, false));
        stopSelf();
    }

    private Notification build(String title, String body, boolean ongoing) {
        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL)
                .setSmallIcon(getApplicationInfo().icon)
                .setContentTitle(title)
                .setContentText(body)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOngoing(ongoing)
                .setAutoCancel(!ongoing);

        Intent open = new Intent(this, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        builder.setContentIntent(PendingIntent.getActivity(this, 1, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));

        if (ongoing) {
            Intent stop = new Intent(this, AdhanService.class).setAction(ACTION_STOP);
            builder.addAction(0, "⏹ إيقاف الأذان", PendingIntent.getService(this, 2, stop,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        }
        return builder.build();
    }

    private void createChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationChannel channel = new NotificationChannel(CHANNEL, "الأذان", NotificationManager.IMPORTANCE_HIGH);
        channel.setSound(null, null);
        ((NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE)).createNotificationChannel(channel);
    }

    private static synchronized void release() {
        playing = false;
        if (player != null) {
            player.release();
            player = null;
        }
    }

    @Override
    public void onDestroy() {
        release();
        AudioManager audio = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        audio.abandonAudioFocus(null);
        super.onDestroy();
    }
}
`;

if (!fs.existsSync(MANIFEST)) fail('مشروع أندرويد غير موجود: شغّل هذه الخطوة بعد npx cap add android');

const activityPath = path.join(JAVA, 'MainActivity.java');
if (!fs.existsSync(activityPath)) fail('MainActivity.java غير موجود');
const activity = fs.readFileSync(activityPath, 'utf8');
if (!activity.includes('MihrabAdhanPlugin') && !/class MainActivity extends BridgeActivity\s*\{\s*\}/.test(activity)) {
  fail('MainActivity.java معدّل مسبقاً، أضف registerPlugin(MihrabAdhanPlugin.class) يدوياً');
}

Object.entries(files).forEach(([name, code]) => fs.writeFileSync(path.join(JAVA, name), code));

let manifest = fs.readFileSync(MANIFEST, 'utf8');
['FOREGROUND_SERVICE', 'FOREGROUND_SERVICE_MEDIA_PLAYBACK', 'RECEIVE_BOOT_COMPLETED', 'WAKE_LOCK', 'POST_NOTIFICATIONS'].forEach((perm) => {
  if (!manifest.includes(`android.permission.${perm}"`)) {
    manifest = manifest.replace('</manifest>', `    <uses-permission android:name="android.permission.${perm}" />\n</manifest>`);
  }
});
if (!manifest.includes('.AdhanService')) {
  manifest = manifest.replace(
    '</application>',
    `    <service android:name=".AdhanService" android:exported="false" android:foregroundServiceType="mediaPlayback" />
        <receiver android:name=".AdhanAlarmReceiver" android:exported="false" />
        <receiver android:name=".AdhanBootReceiver" android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
            </intent-filter>
        </receiver>
    </application>`
  );
}
if (!manifest.includes('.AdhanService')) fail('تعذّر تعديل AndroidManifest.xml');
fs.writeFileSync(MANIFEST, manifest);
console.log('✓ أُضيف مشغّل الأذان الأصلي');
