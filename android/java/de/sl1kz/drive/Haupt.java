package de.sl1kz.drive;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/** Hülle für Android: zeigt das Spiel im Vollbild. Alle Dateien kommen aus der App selbst, nichts wird aus dem Internet geladen. */
public class Haupt extends Activity {
    private static final String WURZEL = "https://spiel.invalid/";
    private WebView w;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            try { // Bild auch neben der Kamera-Aussparung (Feld gibt es erst ab Android 9)
                WindowManager.LayoutParams p = getWindow().getAttributes();
                WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
                getWindow().setAttributes(p);
            } catch (Exception e) { /* dann eben mit Rand */ }
        }
        w = new WebView(this);
        w.setBackgroundColor(0xFF0B0820);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        w.setOverScrollMode(View.OVER_SCROLL_NEVER);
        w.setVerticalScrollBarEnabled(false);
        w.setHorizontalScrollBarEnabled(false);
        w.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return antwort(r.getUrl().toString()); }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String u) { return !u.startsWith(WURZEL); }
        });
        setContentView(w);
        voll();
        w.loadUrl(WURZEL + "index.html");
    }

    private WebResourceResponse antwort(String u) {
        if (u.startsWith("data:") || u.startsWith("blob:")) return null;
        Map<String, String> k = new HashMap<String, String>();
        k.put("Cache-Control", "no-store");
        if (u.startsWith(WURZEL)) {
            String n = u.substring(WURZEL.length());
            int i = n.indexOf('?');
            if (i >= 0) n = n.substring(0, i);
            if (!n.contains("..")) {
                try {
                    InputStream e = getAssets().open("www/" + n);
                    String t = n.endsWith(".html") ? "text/html" : n.endsWith(".js") ? "text/javascript" : n.endsWith(".css") ? "text/css" : n.endsWith(".ogg") ? "audio/ogg" : n.endsWith(".png") ? "image/png" : n.endsWith(".woff2") ? "font/woff2" : "application/octet-stream";
                    return new WebResourceResponse(t, t.startsWith("text/") ? "utf-8" : null, 200, "OK", k, e);
                } catch (Exception e) { /* gibt es nicht: 404 */ }
            }
        }
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", k, new ByteArrayInputStream(new byte[0]));
    }

    private void voll() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override
    public void onWindowFocusChanged(boolean da) { super.onWindowFocusChanged(da); if (da) voll(); }

    @Override
    protected void onPause() { w.evaluateJavascript("window.appPause&&appPause(true)", null); w.onPause(); super.onPause(); }

    @Override
    protected void onResume() { super.onResume(); w.onResume(); w.evaluateJavascript("window.appPause&&appPause(false)", null); voll(); }

    @Override
    protected void onDestroy() { w.destroy(); super.onDestroy(); }

    /** Zurück-Taste: im Spiel Pause oder Menü schließen, auf dem Startbild die App verlassen. */
    @Override
    public void onBackPressed() {
        w.evaluateJavascript("window.appZurueck?appZurueck():0", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) { if (!"1".equals(v)) finish(); }
        });
    }
}
