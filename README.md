# Health Scanner App - React Native Barcode Scanner

A comprehensive React Native mobile application that scans product barcodes and provides detailed nutritional analysis and health scores using the Open Food Facts API.

## Features

### Core Functionality
- ✅ Real-time barcode scanning using device camera
- ✅ Support for EAN-13, UPC-A, EAN-8, and QR codes
- ✅ Integration with Open Food Facts API for product data
- ✅ Comprehensive nutritional information display
- ✅ Health score calculation (1-10 scale)
- ✅ Offline mode with product caching
- ✅ Scan history with local storage

### Health Analysis
- **Health Score (1-10)** based on:
  - Sugar content
  - Sodium levels
  - Fiber content
  - Protein content
  - Additives and preservatives
  - Processing level (NOVA classification)

### UI Features
- 📱 Camera screen with barcode overlay
- 🔦 Torch/flashlight toggle
- 📊 Product details with health visualization
- 📜 Ingredients list with allergen detection
- ⚠️ Color-coded health warnings
- 🎯 Nutri-Score display
- 📱 Scan history management
- ⚙️ User preferences and dietary restrictions

### Additional Features
- 📳 Haptic feedback on successful scan
- 🔊 Voice feedback for accessibility
- 📤 Share product information
- 🌙 Dark mode support
- 🌍 Multi-language ready
- 💾 Offline product caching
- ♿ Accessibility features

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **State Management**: Context API
- **UI Components**: React Native built-in components + Custom components
- **Camera**: expo-camera with barcode scanning
- **Storage**: @react-native-async-storage/async-storage
- **API**: Axios for Open Food Facts API integration
- **Icons**: @expo/vector-icons (Material Icons)
- **Accessibility**: expo-speech, expo-haptics

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Emulator

### Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd HealthScannerApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on specific platform**
   ```bash
   # Android
   npm run android
   
   # iOS (Mac only)
   npm run ios
   
   # Web
   npm run web
   ```

## Project Structure

```
HealthScannerApp/
├── src/
│   ├── components/          # Reusable UI components
│   ├── constants/           # App constants and colors
│   ├── context/             # React Context for state management
│   ├── navigation/          # Navigation configuration
│   ├── screens/             # Screen components
│   │   ├── ScannerScreen.tsx
│   │   ├── ProductDetailsScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   └── PreferencesScreen.tsx
│   ├── services/            # API and storage services
│   │   ├── api.ts          # Open Food Facts API
│   │   └── storage.ts      # AsyncStorage functions
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   │   └── healthCalculator.ts
├── App.tsx                  # Root component
├── app.json                 # Expo configuration
├── package.json
└── README.md
```

## Usage Guide

### Scanning Products

1. Open the app and navigate to the **Scanner** tab
2. Point your camera at a product barcode
3. Wait for automatic detection (you'll feel a vibration)
4. View detailed product information and health score

### Viewing History

1. Navigate to the **History** tab
2. Browse previously scanned products
3. Tap any item to view full details
4. Swipe to delete items from history

### Setting Preferences

1. Navigate to the **Settings** tab
2. Configure dietary restrictions:
   - Vegan
   - Vegetarian
   - Gluten-Free
   - Diabetic-Friendly
   - Low Sodium
   - Keto
3. Enable/disable voice feedback
4. Toggle dark mode
5. Clear history or cache

## Health Score Calculation

The health score (1-10) is calculated using a weighted algorithm:

- **Sugar Content (20%)**: Lower sugar = higher score
- **Sodium Levels (20%)**: Lower sodium = higher score
- **Fiber Content (15%)**: Higher fiber = bonus points
- **Protein Content (15%)**: Higher protein = bonus points
- **Additives (15%)**: Fewer additives = higher score
- **Processing Level (15%)**: Less processed = higher score

### Score Interpretation
- **8-10**: Excellent (Green)
- **6-7**: Good (Light Green)
- **4-5**: Fair (Yellow)
- **2-3**: Poor (Orange)
- **1**: Avoid (Red)

## API Integration

The app uses the **Open Food Facts API** to fetch product data:

**Base URL**: `https://world.openfoodfacts.org/api/v2`

**Endpoints used**:
- `GET /product/{barcode}.json` - Get product by barcode
- `GET /search?search_terms={query}` - Search products

## Permissions

### iOS
- Camera: Required for barcode scanning
- Microphone: Optional for voice feedback

### Android
- CAMERA: Required for barcode scanning
- VIBRATE: For haptic feedback
- INTERNET: For API calls
- ACCESS_NETWORK_STATE: Check connectivity

## Offline Mode

The app caches scanned products locally using AsyncStorage:
- Products are automatically cached after scanning
- Cached products can be viewed without internet
- Manual cache clearing available in settings

## Accessibility Features

- Voice feedback for visually impaired users
- Haptic feedback on scan success
- Large touch targets
- High contrast color coding
- Screen reader compatible

## Troubleshooting

### Camera not working
- Ensure camera permissions are granted
- Restart the app
- Check device settings

### Products not found
- Verify internet connection
- Try scanning different barcode area
- Product may not be in Open Food Facts database

### Slow performance
- Clear product cache in settings
- Clear scan history
- Restart the app

## Future Enhancements

- [ ] Barcode generation
- [ ] Custom product database
- [ ] Meal planning features
- [ ] Nutritional goal tracking
- [ ] Social sharing improvements
- [ ] More language translations
- [ ] Recipe suggestions
- [ ] Advanced filtering

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning and development.

## Credits

- **Open Food Facts**: Product data provider
- **Expo**: Development platform
- **React Native**: Mobile framework
- **Material Icons**: Icon library

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review the troubleshooting section

---

**Version**: 1.0.0  
**Last Updated**: November 2025  
**Developer**: Health Scanner Team
