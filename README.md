# First Step (iD Square)

Android app + synced web app. Tabs: Vault (money), ScreenPulse (usage), Forge (100-day challenge), Tick (lists), Hub (shortcuts), Notes.

## IMPORTANT, read first
The APK was NOT compiled where this project was written (no Android SDK there). The web app was tested in a browser; the native Android code (`android/.../DeviceBridgePlugin.java`, `UsageHelper.java`, `LimitWorker.java`) is written but untested. GitHub Actions compiles it for you in Step 5. If the build fails, open the failed run, copy the red error text and send it back; it is usually a one-line fix.

## Step 1. Supabase (free) for sync
1. Create a project at supabase.com.
2. SQL Editor > paste `supabase/schema.sql` > Run.
3. Authentication > Providers > Email: turn OFF "Confirm email".
4. Project Settings > API: copy the **Project URL** and the **anon public** key. Never use the service_role key.

## Step 2. GitHub repo
Create a new repo, unzip this project and upload everything (including the hidden `.github` folder) to the `main` branch. Or: `git init && git add . && git commit -m init && git remote add origin <url> && git push -u origin main`.

## Step 3. Secrets
Repo > Settings > Secrets and variables > Actions > New repository secret:
- `VITE_SUPABASE_URL` = Project URL
- `VITE_SUPABASE_ANON_KEY` = anon public key

## Step 4. Web app (laptop and mobile browser)
Repo > Settings > Pages > Source: **GitHub Actions**. Run the "Deploy web app" workflow. Your site appears at `https://<user>.github.io/<repo>/`. (Pages on a private repo needs a paid plan; otherwise make the repo public, or drag `first-step-web-dist.zip` contents onto app.netlify.com/drop.)

## Step 5. Android APK
Actions tab > "Build Android APK" > Run workflow (it also runs on every push). Download `FirstStep.apk` from the **Releases** page (tag latest-apk) or the run's Artifacts. On the phone: open the file, allow "install unknown apps", install.

## Step 6. First run on the phone
1. Create a 4-digit passcode (calculator keypad). Fingerprint can be switched on in Settings.
2. Allow **SMS** (Vault > Import SMS), **Usage access** (ScreenPulse opens the system page; enable First Step), and **Notifications**.
3. Settings > Sync: sign in or create an account with an email and password.

## Step 7. Monitor on web
Open the web URL on the laptop or another phone, sign in with the SAME email. Changes appear live. The passcode is per device and is not synced.

## Money SMS
Each account has keywords (e.g. `canara`, `iob`) that are matched against the SMS sender and text. Canara messages carry a balance; IOB only the amount, so edit the IOB balance manually (tap the bank name). Message text is not stored or uploaded, only the parsed amount, date and type.

## Limits
- Sync is last-write-wins per section; edit on one device at a time.
- Usage numbers can differ slightly from Digital Wellbeing.
- SMS auto-import runs when the app is opened.
- Notes with images sync as one block, so keep them small.
- Debug-signed APK, for personal sideloading (not Play Store).

## Local development
```
npm install
cp .env.example .env   # add Supabase values
npm run dev            # web
npm run android:sync   # build + copy to android/
npx cap open android   # Android Studio
```
