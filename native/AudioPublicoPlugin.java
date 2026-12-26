package com.tuabiblia.app;

import android.Manifest;
import android.content.ContentValues;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

@CapacitorPlugin(name = "AudioPublico")
public class AudioPublicoPlugin extends Plugin {

    @PluginMethod
    public void pedirPermissao(PluginCall call) {
        String perm = Build.VERSION.SDK_INT >= 33
            ? Manifest.permission.READ_MEDIA_AUDIO
            : Manifest.permission.READ_EXTERNAL_STORAGE;
        boolean ok = ContextCompat.checkSelfPermission(getContext(), perm)
            == PackageManager.PERMISSION_GRANTED;
        if (!ok) ActivityCompat.requestPermissions(getActivity(), new String[]{perm}, 777);
        JSObject r = new JSObject();
        r.put("granted", ok);
        call.resolve(r);
    }

    @PluginMethod
    public void listar(PluginCall call) {
        String pasta = call.getString("pasta", "");
        JSArray arr = new JSArray();
        try {
            String[] proj = {MediaStore.Audio.Media._ID,
                MediaStore.Audio.Media.DISPLAY_NAME, MediaStore.Audio.Media.SIZE};
            String sel; String[] args;
            if (Build.VERSION.SDK_INT >= 29) {
                sel = MediaStore.Audio.Media.RELATIVE_PATH + " LIKE ?";
                args = new String[]{"Music/" + pasta + "%"};
            } else {
                sel = MediaStore.Audio.Media.DATA + " LIKE ?";
                args = new String[]{"%/Music/" + pasta + "/%"};
            }
            Cursor c = getContext().getContentResolver().query(
                MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, proj, sel, args, null);
            if (c != null) {
                while (c.moveToNext()) {
                    JSObject o = new JSObject();
                    o.put("nome", c.getString(1));
                    o.put("tamanho", c.getLong(2));
                    o.put("uri", Uri.withAppendedPath(
                        MediaStore.Audio.Media.EXTERNAL_CONTENT_URI,
                        String.valueOf(c.getLong(0))).toString());
                    arr.put(o);
                }
                c.close();
            }
        } catch (Exception e) { call.reject(e.getMessage()); return; }
        JSObject r = new JSObject();
        r.put("ficheiros", arr);
        call.resolve(r);
    }

    @PluginMethod
    public void ler(PluginCall call) {
        try {
            InputStream in = getContext().getContentResolver()
                .openInputStream(Uri.parse(call.getString("uri")));
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[65536]; int n;
            while ((n = in.read(buf)) > 0) bos.write(buf, 0, n);
            in.close();
            JSObject r = new JSObject();
            r.put("base64", Base64.encodeToString(bos.toByteArray(), Base64.NO_WRAP));
            call.resolve(r);
        } catch (Exception e) { call.reject(e.getMessage()); }
    }

    @PluginMethod
    public void guardar(PluginCall call) {
        try {
            String pasta = call.getString("pasta", "");
            String nome = call.getString("nome");
            byte[] dados = Base64.decode(call.getString("base64"), Base64.DEFAULT);
            Uri uri;
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.Audio.Media.DISPLAY_NAME, nome);
                v.put(MediaStore.Audio.Media.MIME_TYPE, "audio/ogg");
                v.put(MediaStore.Audio.Media.RELATIVE_PATH, "Music/" + pasta);
                uri = getContext().getContentResolver().insert(
                    MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, v);
            } else {
                File dir = new File(Environment.getExternalStoragePublicDirectory(
                    Environment.DIRECTORY_MUSIC), pasta);
                dir.mkdirs();
                File f = new File(dir, nome);
                uri = Uri.fromFile(f);
            }
            OutputStream out = getContext().getContentResolver().openOutputStream(uri);
            out.write(dados); out.close();
            JSObject r = new JSObject();
            r.put("uri", uri.toString());
            call.resolve(r);
        } catch (Exception e) { call.reject(e.getMessage()); }
    }
        @PluginMethod
    public void mostrarNotificacao(PluginCall call) {
        String titulo = call.getString("titulo", "Bíblia & Hinário & Trechos");
        boolean tocando = call.getBoolean("tocando", true);
        Context ctx = getContext();
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel("reproducao", "Reprodução", NotificationManager.IMPORTANCE_LOW));
        }
        Intent abrir = ctx.getPackageManager().getLaunchIntentForPackage(ctx.getPackageName());
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, abrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
            ? new Notification.Builder(ctx, "reproducao")
            : new Notification.Builder(ctx);
        Notification n = b.setContentTitle(titulo)
            .setContentText(tocando ? "A reproduzir" : "Em pausa")
            .setSmallIcon(tocando ? android.R.drawable.ic_media_play : android.R.drawable.ic_media_pause)
            .setOngoing(true)
            .setContentIntent(pi)
            .build();
        nm.notify(1, n);
        call.resolve();
    }

    @PluginMethod
    public void esconderNotificacao(PluginCall call) {
        NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
        nm.cancel(1);
        call.resolve();
    }
}
