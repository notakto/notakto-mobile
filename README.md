# Notakto Mobile

A mobile app for playing Notakto, built with Expo and React Native.

## Tech Stack

- Expo
- React Native
- TypeScript
- Expo Router

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Configure environment variables

Create a `.env` file in the project root with your Firebase & Google Sign-In credentials:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_WEB_CLIENT_ID=
```

3. Start the development server

```bash
npx expo start
```

4. Scan the QR code with Expo Go or run it on an emulator.

## Project Structure

```
app/              # Expo Router screens and layouts
assets/           # Images, fonts, icons
src/
  components/     # Reusable UI components
  constants/      # App constants
  hooks/          # Custom React hooks
  lib/            # Firebase and external service integrations
  screens/        # Screen-level components
  stores/         # Zustand state stores
  types/          # TypeScript type definitions
```

## License

MIT
