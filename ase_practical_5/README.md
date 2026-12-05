# ASE Practical No. 5

## Title
Design a responsive page layout using Flexbox properties for alignment and spacing.

---

## Aim
To design a responsive, React Native page layout using Flexbox properties for alignment, spacing, and positioning of UI components.

---

## Objectives
1. To understand the concept of Flexbox layout in React Native.
2. To use `flexDirection` for arranging components horizontally (`row`) and vertically (`column`).
3. To implement alignment using `justifyContent` and `alignItems`.
4. To use spacing properties such as `padding`, `margin`, and `gap`.
5. To design a responsive layout that adapts to different screen sizes.

---

## Theory

Flexbox is the primary layout engine in React Native. It provides a flexible and predictable mechanism to align, distribute, and space child components across multiple devices and orientations.

### 1. flexDirection
Defines the primary (main) axis along which child elements are laid out:
- `column` (default in React Native): Arranges elements top-to-bottom.
- `row`: Arranges elements left-to-right.
```jsx
<View style={{ flexDirection: 'row' }}>
```

### 2. justifyContent
Controls alignment of children along the **main axis**:
- `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`
```jsx
<View style={{ justifyContent: 'space-between' }}>
```

### 3. alignItems
Controls alignment of children along the **cross axis**:
- `flex-start`, `center`, `flex-end`, `stretch`
```jsx
<View style={{ alignItems: 'center' }}>
```

### 4. flex
Determines the relative proportion of space a child component consumes:
- If Box A has `flex: 1` and Box B has `flex: 2`, Box B receives 2/3 (66.7%) of available space, while Box A receives 1/3 (33.3%).

### 5. Spacing (Padding, Margin, gap)
- `padding`: Space inside a component container.
- `margin`: Space outside a component boundary.
- `gap`: Uniform space between adjacent flex children.

---

## Expected Output
The application displays:
- Title: `Responsive Flexbox Layout`
- Sections illustrating:
  1. Horizontal Row & Spacing (`flexDirection: 'row'`, `gap`, `space-between`)
  2. Proportional Sizing (`flex: 1` vs `flex: 2`)
  3. Alignment (`justifyContent: 'center'`, `alignItems: 'center'`)
  4. Interactive Direction Switch (`row` ↔ `column`)
- Bottom of the screen:
  ```text
  Layout adjusts according to screen size
  The elements are properly aligned and spaced using Flexbox properties.
  ```

---

## How to Run

1. Navigate to the project directory:
   ```bash
   cd ase_practical_5
   ```

2. Start the Expo development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code in **Expo Go** or press `w` for Web / `a` for Android Emulator.



