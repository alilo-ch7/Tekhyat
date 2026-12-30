package com.alilo.tekhyat;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.graphics.BitmapFactory;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.TextView;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

public class MainActivity extends Activity {

    private WebView webView;
    private WebViewAssetLoader assetLoader;
    private FrameLayout root;
    private FrameLayout splashScreen;
    private TextView startButton;

    private boolean pageReady = false;
    private boolean pendingStart = false;

    private static final String GAME_URL =
            "https://appassets.androidplatform.net/game/index.html?phone";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().setFlags(
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
        );

        hideSystemUI();

        assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler(
                        "/",
                        new WebViewAssetLoader.AssetsPathHandler(this)
                )
                .build();

        root = new FrameLayout(this);

        webView = new WebView(this);
        webView.setBackgroundColor(0xFF10181F);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setDatabaseEnabled(true);
        webView.getSettings().setMediaPlaybackRequiresUserGesture(false);
        webView.getSettings().setLoadWithOverviewMode(true);
        webView.getSettings().setUseWideViewPort(true);
        webView.getSettings().setSupportZoom(false);
        webView.getSettings().setBuiltInZoomControls(false);
        webView.getSettings().setDisplayZoomControls(false);
        webView.getSettings().setAllowFileAccess(false);
        webView.getSettings().setAllowContentAccess(false);
        webView.getSettings().setJavaScriptCanOpenWindowsAutomatically(false);
        webView.getSettings().setMixedContentMode(
                android.webkit.WebSettings.MIXED_CONTENT_NEVER_ALLOW
        );

        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage message) {
                android.util.Log.d(
                        "KhayetHna",
                        message.message() + " -- Line " + message.lineNumber()
                );
                return true;
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public android.webkit.WebResourceResponse shouldInterceptRequest(
                    WebView view,
                    WebResourceRequest request
            ) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(
                    WebView view,
                    WebResourceRequest request
            ) {
                String host = request.getUrl().getHost();

                return host == null ||
                        !host.equals("appassets.androidplatform.net");
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;

                if (pendingStart) {
                    showGame();
                }
            }
        });

        createSplashScreen();
        root.addView(splashScreen, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        setContentView(root);

        webView.loadUrl(GAME_URL);
    }

    private void createSplashScreen() {
        splashScreen = new FrameLayout(this);
        splashScreen.setBackgroundColor(Color.BLACK);

        ImageView background = new ImageView(this);

        try {
            background.setImageBitmap(
                    BitmapFactory.decodeStream(
                            getAssets().open("branding/splash.jpg")
                    )
            );
        } catch (Exception e) {
            android.util.Log.e("KhayetHna", "Splash image error", e);
            background.setBackgroundColor(0xFF10181F);
        }

        background.setScaleType(ImageView.ScaleType.CENTER_CROP);

        splashScreen.addView(background, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        View shade = new View(this);
        shade.setBackgroundColor(0x44000000);

        splashScreen.addView(shade, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        startButton = new TextView(this);
        startButton.setText("اضغط للبدء");
        startButton.setTextColor(Color.WHITE);
        startButton.setTextSize(22);
        startButton.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        startButton.setGravity(Gravity.CENTER);
        startButton.setPadding(dp(34), dp(13), dp(34), dp(13));
        startButton.setClickable(true);
        startButton.setFocusable(true);

        GradientDrawable buttonBackground = new GradientDrawable();
        buttonBackground.setColor(0xE61B252D);
        buttonBackground.setCornerRadius(dp(18));
        buttonBackground.setStroke(dp(2), 0xFFFFC247);
        startButton.setBackground(buttonBackground);
        startButton.setElevation(dp(8));

        FrameLayout.LayoutParams buttonParams =
                new FrameLayout.LayoutParams(
                        ViewGroup.LayoutParams.WRAP_CONTENT,
                        ViewGroup.LayoutParams.WRAP_CONTENT,
                        Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL
                );

        buttonParams.bottomMargin = dp(30);

        splashScreen.addView(startButton, buttonParams);

        startButton.setOnClickListener(v -> {
            if (pageReady) {
                showGame();
            } else {
                pendingStart = true;
                startButton.setText("جارٍ تجهيز اللعبة...");
                startButton.setEnabled(false);
                startButton.setAlpha(0.85f);
            }
        });
    }

    private void showGame() {
        if (splashScreen != null && splashScreen.getParent() == root) {
            root.removeView(splashScreen);
            splashScreen = null;
        }

        webView.setVisibility(View.VISIBLE);
    }

    private int dp(float value) {
        return (int) (value * getResources().getDisplayMetrics().density + 0.5f);
    }

    private void hideSystemUI() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        );
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);

        if (hasFocus) {
            hideSystemUI();
        }
    }

    @Override
    public void onBackPressed() {
        if (splashScreen != null) {
            super.onBackPressed();
        } else if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.stopLoading();
            webView.loadUrl("about:blank");
            webView.destroy();
            webView = null;
        }

        super.onDestroy();
    }
}
