# ASE Practical No. 4

## Title
Create a two-screen app using Stack Navigator and pass data between screens.

---

## Aim
To develop a two-screen React Native application using Stack Navigator and demonstrate how to navigate between screens and pass data from one screen to another.

---

## Objectives
1. To understand navigation in React Native applications.
2. To configure and use Stack Navigator (`@react-navigation/native-stack`).
3. To create multiple screens (`HomeScreen` and `DetailsScreen`).
4. To navigate from one screen to another using `navigation.navigate()`.
5. To pass data between screens using navigation parameters (`route.params`).
6. To retrieve and display the passed data on the destination screen.
7. To return to the previous screen using `navigation.goBack()`.

---

## Theory

Navigation allows users to transition between different views/screens in mobile applications. The React Navigation library is the standard navigation solution for React Native.

### 1. Stack Navigator
A Stack Navigator organizes screens in a stack data structure:
- Opening a screen pushes it onto the stack.
- Going back pops the current screen off the stack.
```jsx
<Stack.Navigator>
  <Stack.Screen name="Home" component={HomeScreen} />
  <Stack.Screen name="Details" component={DetailsScreen} />
</Stack.Navigator>
```

### 2. Navigation
The `navigation` prop is provided to each screen registered in the navigator:
```javascript
navigation.navigate('Details');
```

### 3. Passing Data Between Screens
Data is passed as an object parameter in `navigate`:
```javascript
navigation.navigate('Details', {
  name: 'ABC'
});
```

### 4. Receiving Data on Destination Screen
The destination screen reads the passed data through `route.params`:
```javascript
const { name } = route.params;
```

### 5. Returning to Previous Screen
```javascript
navigation.goBack();
```

---

## Expected Output

### Screen 1 – Home Screen
```text
Home Screen
Welcome to React Native Navigation
[ Go to Details ]
```

### Screen 2 – Details Screen (After clicking button)
```text
Details Screen
Welcome, ABC!
[ Go Back ]
```
The value `"ABC"` is passed from Home Screen to Details Screen.

---

## How to Run

1. Navigate to the project directory:
   ```bash
   cd ase_practical_4
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code using the **Expo Go** app or press `w` for Web / `a` for Android emulator.



