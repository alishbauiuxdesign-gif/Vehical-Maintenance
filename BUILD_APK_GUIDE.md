# APK Build Guide - Easy Method Using EAS

This guide will help you build an APK file for your Vehicle Maintenance App using Expo Application Services (EAS).

## Prerequisites

Before you start, make sure you have:
- Node.js installed on your computer
- An Expo account (free to create)
- Your project is working properly

## Step-by-Step Commands

### 1. Install EAS CLI Globally

```bash
npm install -g eas-cli
```

### 2. Login to Your Expo Account

```bash
eas login
```

> Enter your Expo username and password when prompted. If you don't have an account, create one at [expo.dev](https://expo.dev)

### 3. Configure Your Project for EAS Build

```bash
eas build:configure
```

> This command will create/update your `eas.json` file with build configurations.

### 4. Build APK for Android

**Option A: Build APK (Recommended for testing)**
```bash
eas build -p android --profile preview
```

**Option B: Build AAB (For Google Play Store)**
```bash
eas build -p android --profile production
```

> **Note**: The `preview` profile builds an APK file that you can directly install on Android devices. The `production` profile builds an AAB file for uploading to Google Play Store.

### 5. Wait for Build to Complete

The build process happens on Expo's servers. You'll see:
- Build progress in your terminal
- A link to monitor the build online
- Estimated time remaining

### 6. Download Your APK

Once the build completes:
- The terminal will show a download link
- Click the link or copy it to your browser
- Download the APK file to your computer

**Alternative**: You can also find all your builds at:
```
https://expo.dev/accounts/[your-username]/projects/vehiclemaintenanceapp/builds
```

## Quick Reference - All Commands in Order

```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login
eas login

# 3. Configure project
eas build:configure

# 4. Build APK
eas build -p android --profile preview

# 5. Download from the link provided after build completes
```

## Additional Useful Commands

### Check Build Status
```bash
eas build:list
```

### Build for Specific Device Architecture
```bash
eas build -p android --profile preview --local
```
> This builds locally on your machine (requires Android SDK)

### View Build Logs
```bash
eas build:view [build-id]
```

## Troubleshooting

### If build fails:
1. Check your `app.json` has correct package name
2. Ensure all dependencies are properly installed
3. Check build logs for specific errors

### If you need to update your app version:
Edit `app.json`:
```json
{
  "expo": {
    "version": "1.0.1",
    "android": {
      "versionCode": 2
    }
  }
}
```

## Installing APK on Android Device

1. Transfer the APK file to your Android device
2. Enable "Install from Unknown Sources" in device settings
3. Open the APK file and tap "Install"

## Notes

- **First build** may take 10-20 minutes
- **Subsequent builds** are usually faster (5-10 minutes)
- **Free tier** on Expo allows limited builds per month
- APK files are typically **30-50 MB** in size

## Your Current EAS Configuration

Your project already has an `eas.json` file configured. The preview profile is set to build APK files.

---

**Need Help?** Visit [Expo EAS Build Documentation](https://docs.expo.dev/build/setup/)
