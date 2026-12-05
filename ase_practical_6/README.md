# ASE Practical No. 6

## Title
Apply basic Animated API to create a fade-in effect for a component.

---

## Aim
To implement a basic fade-in animation effect for a React Native component using the `Animated` API.

---

## Objectives
1. To understand the basic concept of animation in React Native.
2. To learn about the React Native `Animated` API.
3. To create and manage an animated value using `Animated.Value`.
4. To implement a fade-in effect using the `opacity` style property.
5. To trigger and start an animation using the `Animated.timing()` method.

---

## Theory

Animation provides smooth visual transitions and improves user experience. React Native provides the `Animated` API for declarative, high-performance animations.

### 1. Animated.Value
Creates a mutable animated value:
```javascript
const fadeAnim = useRef(new Animated.Value(0)).current;
```
- Initial value `0` represents complete transparency (`opacity: 0`).

### 2. Animated.timing()
Maps an animated value across time using an easing curve:
```javascript
Animated.timing(fadeAnim, {
  toValue: 1,
  duration: 2000,
  useNativeDriver: true,
}).start();
```
- `toValue: 1`: Final value (fully visible).
- `duration: 2000`: Animation duration in milliseconds (2 seconds).
- `useNativeDriver: true`: Offloads animation calculations to the native UI thread for 60fps performance without JavaScript bridge bottleneck.

### 3. Animated.View & Opacity
Attaches the animated value to a component's style:
```jsx
<Animated.View style={{ opacity: fadeAnim }}>
  <Text>Welcome to React Native!</Text>
</Animated.View>
```

---

## Expected Output
When the application starts, the message:
```text
"Welcome to React Native!"
```
gradually appears on the screen over a period of 2 seconds, producing a smooth fade-in effect. A "Replay Fade-In" button is provided for repeated demonstration.

---

## How to Run

1. Navigate to the project directory:
   ```bash
   cd ase_practical_6
   ```

2. Start the Expo development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code using the **Expo Go** app or press `w` (Web) / `a` (Android emulator).



