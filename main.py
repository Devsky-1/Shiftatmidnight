import os
from kivy.app import App
from kivy.uix.webview import WebView
from kivy.core.window import Window
from kivy.utils import platform


class ShiftAtMidnightApp(App):
    title = "Shift At Midnight"

    def build(self):
        Window.clearcolor = (0, 0, 0, 1)
        # Fullscreen, no title bar feel
        web = WebView()
        # Try bundled asset locations (python-for-android places source files in assets)
        candidates = [
            "file:///android_asset/index.html",
            "file:///android_asset/www/index.html",
            "file:///android_asset/game/index.html",
        ]
        # Pick first candidate; WebView will load it. If none exist, WebView shows blank;
        # the bundled index.html is included via buildozer source.include_patterns.
        web.url = candidates[0]
        return web

    def on_pause(self):
        return True

    def on_resume(self):
        pass


if __name__ == "__main__":
    ShiftAtMidnightApp().run()
