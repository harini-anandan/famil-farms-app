# Family Farms — Android App
### React Native (Expo) · Google Play Console Ready

---

## App Structure

```
FamilyFarmsApp/
├── App.js                         ← Root + tab navigation
├── app.json                       ← Expo config (package name, version, icons)
├── eas.json                       ← Build profiles (APK preview / AAB production)
├── babel.config.js
├── package.json
└── src/
    ├── theme.js                   ← Colors, shadows, border radii
    └── screens/
        ├── HomeScreen.js          ← Hero, categories, features, website CTA
        ├── LocationsScreen.js     ← Store list with directions + call buttons
        ├── ContactScreen.js       ← Contact cards + message form
        └── CareersScreen.js       ← Job listings with apply-via-email
```

---

## Screens Overview

| Screen    | Features                                                          |
|-----------|-------------------------------------------------------------------|
| Home      | Hero banner, quick links, shop categories, promo, why-us cards   |
| Locations | 4 store cards with hours, features, Directions & Call buttons     |
| Contact   | Phone / email / website / Instagram links + contact form          |
| Careers   | 4 job listings with pay, requirements, and Apply Now button       |

---

## Step 1 — Local Setup

### Prerequisites
- [Node.js](https://nodejs.org) v18 or later
- [Git](https://git-scm.com) (optional)
- [Expo Go app](https://expo.dev/client) on your Android phone for testing

```bash
# Install dependencies
npm install

# Start dev server
npx expo start

# Scan the QR code with Expo Go app on your phone
```

---

## Step 2 — Build APK / AAB with EAS

### Install EAS CLI
```bash
npm install -g eas-cli
```

### Login to Expo
```bash
eas login
# Create account free at: https://expo.dev
```

### Initialize EAS project
```bash
eas init
# This sets your projectId in app.json automatically
```

### Build APK (for testing / sideloading)
```bash
eas build --platform android --profile preview
# Produces a .apk file — install directly on any Android device
```

### Build AAB (for Google Play Store)
```bash
eas build --platform android --profile production
# Produces a .aab file — required by Google Play Console
```

> ✅ EAS builds run in the cloud — **no Android Studio or Java required** on your machine.
> The download link is provided in your terminal and at expo.dev/builds

---

## Step 3 — Google Play Console Upload

### 3a. Create your app
1. Go to **[play.google.com/console](https://play.google.com/console)**
2. Click **Create app**
3. Fill in: App name = `Family Farms`, Category = `Shopping`, Free
4. Complete the required setup tasks in the dashboard

### 3b. Upload your AAB
1. In the left menu → **Release** → **Testing** → **Internal testing**
2. Click **Create new release**
3. Click **Upload** → select your `.aab` file from EAS
4. Add release notes (e.g. "Initial release")
5. Click **Save** → **Review release** → **Start rollout**

### 3c. Fill in Store Listing
Go to **Store presence** → **Main store listing**:

| Field            | Value                                        |
|------------------|----------------------------------------------|
| App name         | Family Farms                                 |
| Short description| Your one-stop shop for everyday needs        |
| Full description | (see below)                                  |
| App icon         | 512×512 PNG with green background            |
| Feature graphic  | 1024×500 PNG                                 |
| Screenshots      | Min 2, phone screenshots                     |

**Suggested full description:**
```
Family Farms is your neighborhood convenience store — 
open late, stocked fresh, and always here for you.

📍 Find your nearest Family Farms location
🛒 Browse our full range of products
📞 Contact us or chat with our team
💼 Explore career opportunities

We accept EBT/SNAP at all locations.
```

### 3d. Complete required policies
- **Privacy Policy URL:** Create a simple page at familyfarmsma.com/privacy
- **Content rating:** Complete the questionnaire (select Shopping / Retail)
- **Data safety:** Declare location permission usage (find nearest store)

### 3e. Publish
Once all green checkmarks appear → **Publish** your app!

---

## Customisation Checklist

Before building, update these values:

### `app.json`
```json
"android": {
  "package": "com.familyfarmsma.app",   ← must match Play Console package name
  "versionCode": 1                       ← increment by 1 for every update
}
```

### `src/screens/LocationsScreen.js`
- Replace the 4 placeholder store addresses, phones, and hours with real data

### `src/screens/ContactScreen.js`
- Replace `info@familyfarmsma.com` with the real contact email

### `src/screens/CareersScreen.js`
- Replace `careers@familyfarmsma.com` with the real HR email
- Update job listings, pay ranges, and requirements

---

## App Icons (required before build)

Place these files in the `assets/` folder:

| File                  | Size      | Usage                     |
|-----------------------|-----------|---------------------------|
| `icon.png`            | 1024×1024 | App icon (all platforms)  |
| `adaptive-icon.png`   | 1024×1024 | Android adaptive icon     |
| `splash.png`          | 1284×2778 | Splash screen             |
| `favicon.png`         | 48×48     | Web favicon               |

> 💡 Use a green (#1a5c1a) background with the Family Farms logo centered.
> Free icon generator: [appicon.co](https://appicon.co)

---

## Update Your App

Every time you push an update to Google Play:

```bash
# 1. Bump versionCode in app.json (e.g. 1 → 2)
# 2. Build new AAB
eas build --platform android --profile production

# 3. In Play Console → Production → Create new release → Upload new .aab
```

---

## Tech Stack

| Library                     | Version | Purpose                   |
|-----------------------------|---------|---------------------------|
| expo                        | ~51     | Managed React Native       |
| react-native                | 0.74    | UI framework               |
| @react-navigation/native    | ^6      | Screen navigation          |
| @react-navigation/bottom-tabs | ^6    | Tab bar                   |
| @expo/vector-icons          | ^14     | Ionicons icon set          |
| expo-splash-screen          | ~0.27   | Splash screen control      |
| react-native-safe-area-context | 4.10 | Safe insets               |

---

## Support

- Expo docs: https://docs.expo.dev
- EAS Build: https://docs.expo.dev/build/introduction
- Google Play Console help: https://support.google.com/googleplay/android-developer
