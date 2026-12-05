# ASE Practical No. 3

## Title
Build an app with TextInput, Button, and display the entered text using event handling.

---

## Aim
To develop a React Native application that accepts text from the user using the `TextInput` component and displays the entered text using a `Button` and event handling.

---

## Objectives
1. To understand the use of the `TextInput` component in React Native.
2. To learn how to accept user input from a text field.
3. To understand event handling using `onChangeText` and `onPress` events.
4. To use state (`useState`) for storing the text entered by the user.
5. To display the entered text dynamically on the screen.

---

## Theory

React Native provides various components for developing interactive mobile applications. `TextInput` and `Button` are commonly used components for accepting user input and performing actions.

### 1. TextInput Component
The `TextInput` component allows users to input text via the native keyboard.
- `placeholder`: Temporary hint text displayed when the input is empty.
- `value`: Current value of the input bound to state.
- `onChangeText`: Callback function triggered on each keystroke.
```jsx
<TextInput
  placeholder="Enter your name"
  value={name}
  onChangeText={setName}
/>
```

### 2. Button Component
The `Button` component provides a standard interactive button.
- `title`: The label displayed on the button.
- `onPress`: Event triggered when the button is clicked/tapped.
```jsx
<Button
  title="Submit"
  onPress={handleSubmit}
/>
```

### 3. State Management
The `useState()` hook stores:
- `name`: Temporary text being entered in `TextInput`.
- `displayName`: Confirmed text shown after pressing the Submit button.
```jsx
const [name, setName] = useState('');
const [displayName, setDisplayName] = useState('');
```

### 4. Event Handling
- `onChangeText={setName}`: Updates `name` as user types.
- `onPress={handleSubmit}`: Copies `name` into `displayName` when Submit is pressed.

---

## Working of the Program
1. The user enters text into the `TextInput` field.
2. The `onChangeText` event dynamically updates the `name` state.
3. When the Submit button is pressed, the `onPress` event calls the `handleSubmit()` function.
4. The entered text is copied to `displayName`.
5. The entered text is displayed dynamically on the screen using the `Text` component.

---

## Expected Output

### Initially:
```text
Enter Your Name
[ Enter your name ]
[ Submit ]
```

### After typing "ABC" and pressing "Submit":
```text
Entered Text: ABC
```

---

## How to Run

1. Navigate to the project directory:
   ```bash
   cd ase_practical_3
   ```

2. Start the Expo development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code using **Expo Go** or press `w` to open in browser / `a` for Android emulator.


