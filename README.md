# Learn Japanese the easy way, Android

The Android app is the [web app](https://github.com/nthapa000/learn_japanese_the_easy_way) wrapped with Capacitor.
Lessons, review and scenes are written once, in the web repository, which is the `web` folder here.

## Try it on a phone

1. Signed in to GitHub, open the Actions tab, pick the newest green `apk` run and download `n5-debug-apk` (kept for 14 days).
2. Unzip it, copy `app-debug.apk` to the phone and open it.
3. Allow installing from that source when the phone asks.

This is a test build. It is not signed for the Play Store. Each build is signed with a new key, so remove the old
app before installing a newer one. That clears progress: save it first from Settings.

## Build it yourself

Needs Node 24, pnpm, Java 21 and Android Studio.

```sh
git clone --recurse-submodules <this repo>
pnpm install
pnpm sync
pnpm open
```

To take in newer lessons: `git submodule update --remote web`, then commit.
