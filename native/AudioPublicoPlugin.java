package com.tuabiblia.app;

import android.Manifest;
import android.content.ContentValues;
import android.content.BroadcastReceiver;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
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
import android.content.IntentFilter;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.InputStream;
import java.io.OutputStream;

@CapacitorPlugin(name = "AudioPublico")
public class AudioPublicoPlugin extends Plugin {
    static AudioPublicoPlugin instancia;
    static MediaSession sessao;
    private BroadcastReceiver recetor;

    @Override
    public void load() {
        instancia = this;
        recetor = new BroadcastReceiver() {
            @Override
            public void onReceive(Context ctx, Intent i) { enviarAcao(i.getAction()); }
        };
        IntentFilter filtro = new IntentFilter();
        filtro.addAction("com.tuabiblia.app.ANTERIOR");
        filtro.addAction("com.tuabiblia.app.PLAY_PAUSE");
        filtro.addAction("com.tuabiblia.app.PROXIMO");
        if (Build.VERSION.SDK_INT >= 33) {
            getContext().registerReceiver(recetor, filtro, Context.RECEIVER_EXPORTED);
        } else {
            getContext().registerReceiver(recetor, filtro);
        }
    }

    private void enviarAcao(String acao) {
        if (acao == null) return;
        JSObject d = new JSObject();
        d.put("acao", acao);
        notifyListeners("botaoMidia", d);
    }

    private PendingIntent botao(String acao, int codigo) {
        Intent i = new Intent(acao);
        i.setPackage(getContext().getPackageName());
        return PendingIntent.getBroadcast(getContext(), codigo, i,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    @PluginMethod
    public void pedirPermissao(PluginCall call) {
        String perm = Build.VERSION.SDK_INT >= 33
            ? Manifest.permission.READ_MEDIA_AUDIO
            : Manifest.permission.READ_EXTERNAL_STORAGE;
        boolean ok = ContextCompat.checkSelfPermission(getContext(), perm)
            == PackageManager.PERMISSION_GRANTED;
        if (!ok) ActivityCompat.requestPermissions(getActivity(), new String[]{perm}, 777);
        if (Build.VERSION.SDK_INT >= 33
            && ContextCompat.checkSelfPermission(getContext(), Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(getActivity(),
                new String[]{Manifest.permission.POST_NOTIFICATIONS}, 778);
        }
        JSObject r = new JSObject();
        r.put("granted", ok);
        call.resolve(r);
    }

    private boolean ehJson(String nome) {
        return nome != null && nome.toLowerCase().endsWith(".json");
    }

    // Audio vive em Music/pasta, legenda vive em Documents/pasta
    private Uri coleccao(boolean json) {
        return json ? MediaStore.Files.getContentUri("external")
                    : MediaStore.Audio.Media.EXTERNAL_CONTENT_URI;
    }

    private String caminho(boolean json, String pasta) {
        return (json ? "Documents/" : "Music/") + pasta;
    }

    private void recolher(JSArray arr, boolean json, String pasta) {
        try {
            String[] proj = {"_id", "_display_name", "_size"};
            String sel; String[] args;
            if (json) {
                sel = "_display_name LIKE ?";
                args = new String[]{"%.json"};
            } else if (Build.VERSION.SDK_INT >= 29) {
                sel = "relative_path LIKE ?";
                args = new String[]{caminho(json, pasta) + "%"};
            } else {
                sel = "_data LIKE ?";
                args = new String[]{"%/" + caminho(json, pasta) + "/%"};
            }
            Cursor c = getContext().getContentResolver().query(coleccao(json), proj, sel, args, null);
            if (c != null) {
                while (c.moveToNext()) {
                    JSObject o = new JSObject();
                    o.put("nome", c.getString(1));
                    o.put("tamanho", c.getLong(2));
                    o.put("uri", Uri.withAppendedPath(coleccao(json),
                        String.valueOf(c.getLong(0))).toString());
                    arr.put(o);
                }
                c.close();
            }
        } catch (Exception e) {
            // uma colecção falhar não pode deitar a outra abaixo
        }
    }

    @PluginMethod
    public void listar(PluginCall call) {
        String pasta = call.getString("pasta", "");
        JSArray arr = new JSArray();
        recolher(arr, false, pasta);
        recolher(arr, true, pasta);
        JSObject r = new JSObject();
        r.put("ficheiros", arr);
        call.resolve(r);
    }

    @PluginMethod
    public void ler(PluginCall call) {
        try {
            InputStream in = getContext().getContentResolver()
                .openInputStream(Uri.parse(call.getString("uri")));
            if (in == null) { call.reject("ficheiro nao abriu"); return; }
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
            boolean json = ehJson(nome);
            byte[] dados = Base64.decode(call.getString("base64"), Base64.DEFAULT);
            Uri uri;
            if (Build.VERSION.SDK_INT >= 29) {
                getContext().getContentResolver().delete(coleccao(json),
                    "_display_name=? AND relative_path LIKE ?",
                    new String[]{nome, caminho(json, pasta) + "%"});
                ContentValues v = new ContentValues();
                v.put("_display_name", nome);
                v.put("mime_type", json ? "application/json" : "audio/ogg");
                v.put("relative_path", caminho(json, pasta));
                uri = getContext().getContentResolver().insert(coleccao(json), v);
            } else {
                File dir = new File(Environment.getExternalStoragePublicDirectory(
                    json ? Environment.DIRECTORY_DOCUMENTS : Environment.DIRECTORY_MUSIC), pasta);
                dir.mkdirs();
                uri = Uri.fromFile(new File(dir, nome));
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
        String tipo = call.getString("tipo", "");
        boolean tocando = call.getBoolean("tocando", true);
        long posicao = (long) (call.getDouble("posicao", 0.0) * 1000);
        long duracao = (long) (call.getDouble("duracao", 0.0) * 1000);
        Context ctx = getContext();

        if (sessao == null) {
            sessao = new MediaSession(ctx, "AudioPublico");
            sessao.setCallback(new MediaSession.Callback() {
                @Override public void onPlay() { enviarAcao("com.tuabiblia.app.PLAY_PAUSE"); }
                @Override public void onPause() { enviarAcao("com.tuabiblia.app.PLAY_PAUSE"); }
                @Override public void onSkipToNext() { enviarAcao("com.tuabiblia.app.PROXIMO"); }
                @Override public void onSkipToPrevious() { enviarAcao("com.tuabiblia.app.ANTERIOR"); }
            });
        }
        sessao.setMetadata(new MediaMetadata.Builder()
            .putString(MediaMetadata.METADATA_KEY_TITLE, titulo)
            .putString(MediaMetadata.METADATA_KEY_ARTIST, tipo)
            .putLong(MediaMetadata.METADATA_KEY_DURATION, duracao)
            .build());
        sessao.setPlaybackState(new PlaybackState.Builder()
            .setState(tocando ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                posicao, tocando ? 1f : 0f)
            .setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE
                | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS
                | PlaybackState.ACTION_SEEK_TO)
            .build());
        sessao.setActive(true);

        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(
                "reproducao", "Reprodução", NotificationManager.IMPORTANCE_LOW));
        }
        Intent abrir = ctx.getPackageManager().getLaunchIntentForPackage(ctx.getPackageName());
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, abrir,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
            ? new Notification.Builder(ctx, "reproducao")
            : new Notification.Builder(ctx);
        Notification n = b.setContentTitle(titulo)
            .setContentText(tipo)
            .setSmallIcon(tocando ? android.R.drawable.ic_media_play : android.R.drawable.ic_media_pause)
            .setOngoing(tocando)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setContentIntent(pi)
            .addAction(android.R.drawable.ic_media_previous, "Anterior",
                botao("com.tuabiblia.app.ANTERIOR", 1))
            .addAction(tocando ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play,
                tocando ? "Pausa" : "Play", botao("com.tuabiblia.app.PLAY_PAUSE", 2))
            .addAction(android.R.drawable.ic_media_next, "Próximo",
                botao("com.tuabiblia.app.PROXIMO", 3))
            .setStyle(new Notification.MediaStyle()
                .setMediaSession(sessao.getSessionToken())
                .setShowActionsInCompactView(0, 1, 2))
            .build();
        nm.notify(1, n);
        call.resolve();
    }

    @PluginMethod
    public void esconderNotificacao(PluginCall call) {
        NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
        nm.cancel(1);
        if (sessao != null) sessao.setActive(false);
        call.resolve();
    }
}
