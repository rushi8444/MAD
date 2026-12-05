# ASE Practical No. 2

## Title
Implement an application demonstrating the use of props, state, and event handling.

---

## Aim
To develop a React Native application demonstrating the use of props, state, and event handling.

---

## Objectives
1. To understand the concept of props in React Native.
2. To understand and implement state management using the `useState` hook.
3. To handle user interactions using event handlers (`onPress`).
4. To understand the difference between props and state.
5. To create an interactive React Native application.

---

## Theory

React Native applications are built using reusable components. Props, state, and event handling are fundamental concepts used to make these components dynamic and interactive.

### 1. Props (Properties)
- Props are used to pass data from a parent component down to a child component.
- Props are **immutable (read-only)** and cannot be altered by the child component.
- **Example in Code:**
  ```jsx
  const Student = (props) => {
    return <Text>Welcome, {props.name}!</Text>;
  };

  // Usage:
  <Student name="React Native Student" />
  ```

### 2. State
- State is used to store data that changes over time during component lifecycle or user interaction.
- In functional components, the `useState()` hook is used:
  ```jsx
  const [count, setCount] = useState(0);
  ```
  - `count`: Represents current state value.
  - `setCount`: Dispatch function to update state.
  - `0`: Initial state value.
- When state updates, React Native re-renders the component to reflect new values.

### 3. Event Handling
- Used to handle user interactions such as button presses or touches.
- Handled using the `onPress` prop on interactive components (`Button`, `TouchableOpacity`, `Pressable`).
  ```jsx
  <Button title="Click Me" onPress={handlePress} />
  ```

---

## Program Explanation
- **`Student` Component:** Receives the student's name through `props.name`.
- **`useState(0)`:** Initializes `count` state with 0.
- **`handlePress()`:** Increments `count` on every click.
- **`Button` Component:** Triggers `handlePress` via `onPress`.
- **Screen Re-render:** Displays the updated counter automatically.

---

## Expected Output
1. **Initial Screen:**
   - Badge: `PRACTICAL NO. 2`
   - `Welcome, React Native Student!`
   - `Button pressed: 0 times`
2. **After Clicking "Click Me":**
   - Counter increments to `Button pressed: 1 times`
   - Continues to increment on each subsequent press.

---

## How to Run

1. Navigate to the project directory:
   ```bash
   cd ase_practical_2
   ```

2. Start the Expo development server:
   ```bash
   npx expo start
   ```

3. Open on your phone with **Expo Go** or run on web/emulator.

