# Array Manager React Component

A React component that uses `useState` to manage an array with various operations.

## Features

- ✅ Add a new number to the end of the array
- ✅ Update a specific index (change value at index)
- ✅ Remove a specific number from the array
- ✅ Insert a number at a specific index (default: insert 15)
- ✅ Update all values in the array (increase each number by 10)
- ✅ Display the current array on the screen
- ✅ Warning message when array length exceeds 20

## Installation

```bash
npm install
```

## Running the App

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Usage

The component provides buttons and input fields for each operation:

1. **Add to End**: Enter a number and click "Add" to append it to the array
2. **Update at Index**: Enter an index and new value to update that position
3. **Remove Value**: Enter a number to remove all occurrences from the array
4. **Insert at Index**: Enter an index and value (default 15) to insert at that position
5. **Update All**: Click to increase all numbers in the array by 10

When the array length exceeds 20, a warning message "Message limit exceeded" will be displayed.

