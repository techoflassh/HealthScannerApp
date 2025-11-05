# Command Reference - Health Scanner App

Quick reference for all npm commands and common operations.

## 🚀 Basic Commands

### Start Development Server
```bash
npm start
```
Opens Expo DevTools with QR code for device testing.

### Platform-Specific Commands
```bash
# Android
npm run android

# iOS (Mac only)
npm run ios

# Web Browser
npm run web
```

### Clear Cache
```bash
npm start -- --clear
```
Clears Metro bundler cache and restarts.

## 📦 Installation & Setup

### Initial Setup
```bash
cd HealthScannerApp
npm install
```

### Install Individual Package
```bash
npm install <package-name>
```

### Update Dependencies
```bash
# Update all packages
npm update

# Check for outdated packages
npm outdated
```

## 🛠️ Development Tools

### TypeScript Type Checking
```bash
# Check types without building
npx tsc --noEmit
```

### Format Code (if Prettier is installed)
```bash
npx prettier --write "src/**/*.{ts,tsx}"
```

### Lint Code (if ESLint is installed)
```bash
npx eslint "src/**/*.{ts,tsx}"
```

## 📱 Device Testing

### Using Expo Go App

**Android**:
1. Install Expo Go from Play Store
2. Run `npm start`
3. Scan QR code with Expo Go app

**iOS**:
1. Install Expo Go from App Store
2. Run `npm start`
3. Scan QR code with Camera app (opens in Expo Go)

### Using Physical Device via USB

**Android**:
```bash
# Enable USB debugging on device
# Connect via USB
npm run android
```

**iOS** (Mac only):
```bash
# Device must be trusted
npm run ios --device
```

### Using Emulator/Simulator

**Android Emulator**:
```bash
# Start emulator first, then:
npm run android
```

**iOS Simulator** (Mac only):
```bash
npm run ios
```

## 🏗️ Building for Production

### EAS Build (Recommended)

**Setup EAS**:
```bash
npm install -g eas-cli
eas login
eas build:configure
```

**Build Android**:
```bash
eas build --platform android
```

**Build iOS**:
```bash
eas build --platform ios
```

**Build Both**:
```bash
eas build --platform all
```

### Classic Build

**Android APK**:
```bash
expo build:android -t apk
```

**iOS IPA** (Mac only):
```bash
expo build:ios
```

## 🧹 Maintenance Commands

### Clear AsyncStorage (in app)
```
Settings → Clear History
Settings → Clear Cache
```

### Clear Node Modules
```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules
npm install

# Unix/Mac
rm -rf node_modules
npm install
```

### Clear Watchman (if issues)
```bash
watchman watch-del-all
```

### Reset Metro Bundler
```bash
npx react-native start --reset-cache
```

## 🐛 Debugging Commands

### Open React Native Debugger
```bash
# In browser console
# Press 'd' in Expo app
# Select "Debug remote JS"
```

### Show Developer Menu

**Android**:
- Shake device
- Or: `adb shell input keyevent 82`

**iOS**:
- Shake device
- Or: `⌘D` in simulator

### View Logs

**Android Logcat**:
```bash
adb logcat | grep "ReactNative"
```

**iOS Console** (Mac only):
```bash
xcrun simctl spawn booted log stream --predicate 'eventMessage contains "React"'
```

## 📊 Performance Analysis

### Bundle Size Analysis
```bash
npx expo-cli customize:web
npm run build:web
npx source-map-explorer 'build/static/js/*.js'
```

### Performance Monitor
```
In app: Shake → Show Perf Monitor
```

## 🔧 Expo Commands

### Upgrade Expo SDK
```bash
npx expo upgrade
```

### Eject from Expo (Advanced)
```bash
npx expo prebuild
```

### Doctor (Check for issues)
```bash
npx expo-doctor
```

### Check Environment
```bash
npx expo-env-info
```

## 📲 Publishing

### Publish to Expo
```bash
npx expo publish
```

### Submit to App Stores

**Android**:
```bash
eas submit --platform android
```

**iOS**:
```bash
eas submit --platform ios
```

## 🧪 Testing Commands

### Run Tests (if Jest is configured)
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm test -- --watch
```

### Test Coverage
```bash
npm test -- --coverage
```

## 📝 Project Information

### List Installed Packages
```bash
npm list --depth=0
```

### Check Package Version
```bash
npm list <package-name>
```

### Audit Security
```bash
npm audit
npm audit fix
```

## 🔄 Git Commands (Common)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit"
```

### Create Branch
```bash
git checkout -b feature/new-feature
```

### Push to Remote
```bash
git remote add origin <url>
git push -u origin main
```

## 💾 Backup Commands

### Backup package.json
```bash
# Windows PowerShell
Copy-Item package.json package.json.backup

# Unix/Mac
cp package.json package.json.backup
```

### Export Dependencies List
```bash
npm list --json > dependencies.json
```

## 🎯 Quick Fixes

### Problem: App won't start
```bash
npm start -- --clear
# Or
rm -rf node_modules package-lock.json
npm install
npm start
```

### Problem: TypeScript errors
```bash
npx tsc --noEmit
```

### Problem: Metro bundler issues
```bash
# Windows PowerShell
Remove-Item -Recurse -Force $env:LOCALAPPDATA\Temp\metro-*
npm start -- --reset-cache

# Unix/Mac
rm -rf $TMPDIR/metro-*
npm start -- --reset-cache
```

### Problem: Expo cache issues
```bash
npx expo start -c
```

## 📱 Device-Specific Commands

### Android Debug Bridge (ADB)

**List Devices**:
```bash
adb devices
```

**Install APK**:
```bash
adb install app.apk
```

**Uninstall App**:
```bash
adb uninstall com.healthscanner.app
```

**Reverse Port** (for API testing):
```bash
adb reverse tcp:3000 tcp:3000
```

### iOS (Mac only)

**List Simulators**:
```bash
xcrun simctl list devices
```

**Boot Simulator**:
```bash
xcrun simctl boot "iPhone 14"
```

## 🌐 Environment Variables

### Set Environment Variable (Temporary)

**Windows PowerShell**:
```powershell
$env:NODE_ENV="development"
npm start
```

**Unix/Mac**:
```bash
NODE_ENV=development npm start
```

## 📊 Monitoring

### Watch File Changes
```bash
npm start
# Changes are automatically detected
```

### Live Reload
```
In app: Shake → Enable Live Reload
```

## 🎨 Asset Management

### Optimize Images
```bash
npm install -g sharp-cli
sharp -i input.png -o output.png
```

### Generate Icons
```bash
npx expo-optimize
```

## 🔐 Security

### Update Vulnerable Packages
```bash
npm audit
npm audit fix
npm audit fix --force  # Use with caution
```

### Check for Updates
```bash
npm outdated
```

---

## 💡 Pro Tips

1. **Use `--clear` flag** when things get weird:
   ```bash
   npm start -- --clear
   ```

2. **Quick device shake** in Expo Go to access dev menu

3. **Use `npx` prefix** to run packages without global install:
   ```bash
   npx expo-doctor
   ```

4. **Tunnel mode** for testing on different network:
   ```bash
   npm start -- --tunnel
   ```

5. **Keep dependencies updated**:
   ```bash
   npm outdated
   npm update
   ```

---

**Last Updated**: November 2025  
**Applies to**: Health Scanner App v1.0.0
