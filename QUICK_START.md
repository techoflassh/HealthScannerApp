# Quick Start Guide - Health Scanner App

## 🚀 Getting Started in 3 Minutes

### Step 1: Install Dependencies
```bash
cd HealthScannerApp
npm install
```

### Step 2: Start the App
```bash
npm start
```

### Step 3: Run on Your Device
- **Android**: Press `a` in terminal or scan QR code with Expo Go app
- **iOS**: Press `i` in terminal (Mac only) or scan QR code with Camera app
- **Web**: Press `w` in terminal

## 📱 First Time Setup

1. **Grant Camera Permission**: Required for barcode scanning
2. **Configure Preferences** (Optional):
   - Go to Settings tab
   - Set dietary restrictions
   - Enable voice feedback if needed

## 🔍 How to Scan Your First Product

1. Tap the **Scanner** tab at the bottom
2. Point camera at a product barcode
3. Keep the barcode centered in the frame
4. Wait for automatic detection (you'll feel a vibration)
5. View the health score and nutritional information

## 📊 Understanding Health Scores

| Score | Rating | Color | Meaning |
|-------|--------|-------|---------|
| 8-10  | Excellent | 🟢 Green | Very healthy choice |
| 6-7   | Good | 🟢 Light Green | Generally healthy |
| 4-5   | Fair | 🟡 Yellow | Moderate consumption |
| 2-3   | Poor | 🟠 Orange | Limit intake |
| 1     | Avoid | 🔴 Red | Unhealthy option |

## 🎯 Key Features to Try

### 1. Scanner Features
- ✨ Toggle flashlight for low-light scanning
- 📳 Feel haptic feedback on successful scan
- 🔊 Enable voice feedback in settings

### 2. Product Details
- 📊 View comprehensive nutrition facts
- ⚠️ Check health warnings
- ✅ See positive highlights
- 🏷️ View Nutri-Score grade
- 📤 Share product info with friends

### 3. History Management
- 📜 View all scanned products
- 🔄 Re-scan from history
- 🗑️ Delete individual items
- 🧹 Clear all history in settings

### 4. Dietary Preferences
Set your dietary needs to get personalized warnings:
- 🌱 Vegan
- 🥬 Vegetarian
- 🌾 Gluten-Free
- 💉 Diabetic-Friendly
- 🧂 Low Sodium
- 🔥 Keto

## 🛠️ Troubleshooting

### Camera Not Working?
```
1. Check app permissions in device settings
2. Restart the app
3. Make sure you're not running on web (camera needs physical device)
```

### Product Not Found?
```
1. Check internet connection
2. Try scanning a different part of the barcode
3. Product might not be in the database yet
```

### App Running Slow?
```
1. Go to Settings → Clear Cache
2. Go to Settings → Clear History
3. Restart the app
```

## 📝 Development Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (Mac only)
npm run ios

# Run on Web
npm run web

# Clear cache
npm start -- --clear
```

## 🎓 Learning the Codebase

### Key Files to Understand

1. **`src/screens/ScannerScreen.tsx`**
   - Camera integration
   - Barcode scanning logic
   - Permission handling

2. **`src/utils/healthCalculator.ts`**
   - Health score algorithm
   - Nutritional analysis
   - Warning generation

3. **`src/services/api.ts`**
   - Open Food Facts API integration
   - Product fetching
   - Alternative suggestions

4. **`src/services/storage.ts`**
   - AsyncStorage operations
   - History management
   - Offline caching

5. **`src/context/AppContext.tsx`**
   - Global state management
   - User preferences
   - Dark mode toggle

## 🧪 Testing the App

### Test Barcodes
Try scanning these common product barcodes:
- **3017620422003** - Nutella
- **5449000000996** - Coca-Cola
- **3228857000166** - Danone Yogurt
- **8076809513210** - Barilla Pasta

### Test Scenarios

1. **Healthy Product**: Scan fresh produce or whole foods
2. **Processed Food**: Scan packaged snacks
3. **Offline Mode**: 
   - Scan a product
   - Turn off internet
   - Scan the same product again

## 📚 Next Steps

1. **Customize Colors**: Edit `src/constants/index.ts`
2. **Add Features**: Extend screens in `src/screens/`
3. **Modify Health Algorithm**: Update `src/utils/healthCalculator.ts`
4. **Add Languages**: Implement i18n support
5. **Deploy**: Build for production with `expo build`

## 🔗 Useful Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Open Food Facts API](https://world.openfoodfacts.org/data)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💡 Pro Tips

1. **Use Flashlight**: Enable torch for better scanning in low light
2. **Check History**: Review patterns in your food choices
3. **Set Preferences**: Get personalized dietary warnings
4. **Voice Feedback**: Great for hands-free usage while shopping
5. **Share Products**: Help friends make healthier choices

---

**Need Help?** Open an issue on GitHub or check the main README.md

Happy Scanning! 🎉
