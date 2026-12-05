# ASE Practical No. 1

## Title
Create a simple React Native app displaying a welcome message using `Text`, `View`, and `Image` components.

---

## Aim
To create a simple, React Native application that displays a welcome message using the `Text`, `View`, and `Image` components.

---

## Objectives
1. To understand the basic structure of a React Native application.
2. To learn the use of the `View` component for creating layout and containment.
3. To display text content using the `Text` component.
4. To display an image using the `Image` component.
5. To apply basic styling using the `StyleSheet` API.

---

## Theory

React Native is an open-source framework developed by Meta for building cross-platform mobile applications using JavaScript and React. It maps directly to native UI building blocks on Android and iOS.

### 1. View Component
The `View` component is the most fundamental component for building UI. It acts as a container supporting Flexbox layout, styling, touch handling, and accessibility controls.
```jsx
<View style={styles.container}>
  {/* Nested Components */}
</View>
```

### 2. Text Component
The `Text` component is used to render text strings. Unlike web HTML where text can be placed directly inside `<div>`, React Native strictly requires all text to be wrapped inside `<Text>` components.
```jsx
<Text style={styles.title}>Welcome to React Native!</Text>
```

### 3. Image Component
The `Image` component displays images. It supports network images (via `{ uri: '...' }`) and local static assets (via `require('./path')`).
```jsx
<Image
  source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
  style={styles.logo}
/>
```

### 4. StyleSheet API
React Native uses JavaScript objects for styling. `StyleSheet.create()` ensures styles are validated and optimized.

---

## Expected Output
The application displays:
- React Native logo / graphic
- Main heading: `"Welcome to React Native!"`
- Subtitle: `"Learn and Build Mobile Applications"`
- All content cleanly centered on the screen

---

## How to Run the Application

1. Open a terminal in this project folder:
   ```bash
   cd ase_practical_1
   ```

2. Start the Expo development server:
   ```bash
   npx expo start
   ```

3. To view the app:
   - **On Mobile Device:** Install **Expo Go** from Google Play Store or Apple App Store and scan the QR code.
   - **On Android Emulator:** Press `a` in the terminal.
   - **On Web Browser:** Press `w` in the terminal (or run `npx expo start --web`).
