import os, re, shutil

destino = "android/app/src/main/java/com/tuabiblia/app"
os.makedirs(destino, exist_ok=True)
shutil.copy("native/AudioPublicoPlugin.java", destino + "/AudioPublicoPlugin.java")

main = destino + "/MainActivity.java"
s = open(main).read()
if "AudioPublicoPlugin" not in s:
    s = s.replace("import com.getcapacitor.BridgeActivity;",
        "import android.os.Bundle;\nimport com.getcapacitor.BridgeActivity;")
    s = re.sub(r"(public class MainActivity extends BridgeActivity \{)",
        r"""\1
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AudioPublicoPlugin.class);
        super.onCreate(savedInstanceState);
    }""", s)
    open(main, "w").write(s)

mani = "android/app/src/main/AndroidManifest.xml"
s = open(mani).read()
perms = """    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />
"""
if "READ_MEDIA_AUDIO" not in s:
    s = s.replace("<application", perms + "    <application", 1)

recetor = """        <receiver android:name=".AudioPublicoPlugin$Recetor" android:exported="false">
            <intent-filter>
                <action android:name="com.tuabiblia.app.ANTERIOR" />
                <action android:name="com.tuabiblia.app.PLAY_PAUSE" />
                <action android:name="com.tuabiblia.app.PROXIMO" />
            </intent-filter>
        </receiver>
"""
if "AudioPublicoPlugin$Recetor" not in s:
    s = s.replace("</application>", recetor + "    </application>", 1)

open(mani, "w").write(s)

print("Plugin AudioPublico instalado")
