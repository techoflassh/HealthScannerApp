# 📱 Build APK Guide - Health Scanner App

## Quick Steps to Get APK on Your Phone

### **Method 1: EAS Build (Easiest - Recommended)**

This method builds your APK in the cloud and you download it.

#### Step 1: Login to Expo
```powershell
eas login
```
Enter your Expo account credentials (create free account at expo.dev if needed)

#### Step 2: Build APK
```powershell
eas build --platform android --profile preview
```

This will:
- Upload your code to Expo servers
- Build the APK in the cloud
- Give you a download link when done (takes 10-15 minutes)

#### Step 3: Download and Install
- Open the download link on your Android phone
- Download the APK
- Install it (you may need to enable "Install from unknown sources")

---

### **Method 2: Local Build with Expo (No Cloud)**

If you don't want to create an Expo account:

#### Step 1: Install Expo CLI
```powershell
npm install -g expo-cli
```

#### Step 2: Build Locally
```powershell
npx expo export --platform android
```

This creates an optimized bundle but NOT an APK yet.

---

### **Method 3: Use Development Build (Instant Testing)**

Build a custom development client that works without Expo Go:

#### Step 1: Create Development Build
```powershell
eas build --profile development --platform android
```

#### Step 2: Install on Phone
Download and install the generated APK

#### Step 3: Run Your App
```powershell
npm start --dev-client
```

---

## **EASIEST SOLUTION - Use These Commands:**

### **For Testing (APK you can install):**
```powershell
# 1. Login (one time only)
eas login

# 2. Build APK (choose "preview" profile)
eas build --platform android --profile preview

# Wait 10-15 minutes, then download APK from the link provided
```

### **For Production (Play Store ready):**
```powershell
eas build --platform android --profile production
```

---

## **Alternative: Use Expo's Online Build Service**

If command line doesn't work, use the web interface:

1. Go to https://expo.dev
2. Sign in or create account
3. Create new project
4. Upload your code
5. Click "Build" → Android → APK
6. Download when ready

---

## **Download APK Directly:**

Once build is complete, you'll get a link like:
```
https://expo.dev/artifacts/eas/xxxxx.apk
```

**On your phone:**
1. Open this link in Chrome
2. Download APK
3. Go to Downloads folder
4. Tap the APK file
5. Allow "Install from unknown sources" if asked
6. Install the app

---

## **Troubleshooting:**

### Build fails?
```powershell
# Clear cache and try again
npm start -- --clear
eas build --platform android --profile preview --clear-cache
```

### "Not logged in" error?
```powershell
eas login
# Or create account at expo.dev
```

### Want to track build progress?
Go to: https://expo.dev/accounts/[your-username]/projects/healthscannerapp/builds

---

## **Quick Command Reference:**

```powershell
# Install EAS CLI (done already)
npm install -g eas-cli

# Login to Expo
eas login

# Build APK for testing
eas build --platform android --profile preview

# Build APK for production
eas build --platform android --profile production

# Check build status
eas build:list

# View build logs
eas build:view [build-id]
```

---

## **What Happens During Build:**

1. ✅ Your code is uploaded to Expo servers
2. ✅ Dependencies are installed
3. ✅ Android project is generated
4. ✅ APK is compiled
5. ✅ Download link is provided
6. ✅ You install APK on your phone

**Build time:** Usually 10-15 minutes

---

## **File Size:**

- **Preview APK**: ~50-80 MB
- **Production APK**: ~40-60 MB (optimized)

---

## **After Installation:**

1. Open the Health Scanner app
2. Grant camera permission
3. Start scanning barcodes!
4. Works offline with cached products

---

## **No Expo Account? No Problem!**

You can create a free account in 30 seconds:
1. Go to https://expo.dev/signup
2. Enter email and password
3. Verify email
4. Done!

---

## **Best Practice:**

For your first build, use **preview** profile:
```powershell
eas build --platform android --profile preview
```

This creates an APK you can easily install and test!

---

**Need help?** The build process will show you progress and any errors.
