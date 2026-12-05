# ASE Practical No. 8

## Title
Store and retrieve user preferences using AsyncStorage.

---

## Aim
To develop a React Native application that stores and retrieves user preferences using `AsyncStorage`.

---

## Objectives
1. To understand the concept of persistent local storage in React Native.
2. To learn how to install and use the `@react-native-async-storage/async-storage` library.
3. To store user preferences locally on the device using `setItem()`.
4. To retrieve previously stored preferences using `getItem()`.
5. To update and delete stored preference data using `removeItem()`.

---

## Theory

`AsyncStorage` is an unencrypted, asynchronous, persistent, key-value storage system for React Native. It allows applications to store small amounts of persistent data across app restarts.

### 1. setItem()
Stores a value associated with a unique string key:
```javascript
await AsyncStorage.setItem('username', 'ABC');
```
*Note: For objects or arrays, serialize with `JSON.stringify()`.*

### 2. getItem()
Retrieves previously stored data for a given key:
```javascript
const value = await AsyncStorage.getItem('username');
```
*Returns `null` if no value was found for the key.*

### 3. removeItem()
Deletes the key-value pair from local storage:
```javascript
await AsyncStorage.removeItem('username');
```

---

## Expected Output

The application displays:
```text
User Preferences
[ Enter your name ]
[ Save Preference ]
[ Retrieve Preference ]
[ Delete Preference ]
```

### After typing "ABC" and selecting "Save Preference":
```text
Saved Name: ABC
```

### After closing and reopening the application:
Selecting **"Retrieve Preference"** retrieves the previously stored name (`ABC`).

---

## How to Run

1. Navigate to the project directory:
   ```bash
   cd ase_practical_8
   ```

2. Start the Expo development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code using **Expo Go** or press `w` (Web) / `a` (Android Emulator).



