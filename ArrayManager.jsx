import React, { useState } from 'react';
import './ArrayManager.css';

const ArrayManager = () => {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);
  const [addValue, setAddValue] = useState('');
  const [updateIndex, setUpdateIndex] = useState('');
  const [updateValue, setUpdateValue] = useState('');
  const [removeValue, setRemoveValue] = useState('');
  const [insertIndex, setInsertIndex] = useState('');
  const [insertValue, setInsertValue] = useState('15');

  // Add a new number to the end of the array
  const handleAdd = () => {
    const num = parseFloat(addValue);
    if (!isNaN(num)) {
      setNumbers([...numbers, num]);
      setAddValue('');
    }
  };

  // Update a specific index
  const handleUpdate = () => {
    const index = parseInt(updateIndex);
    const value = parseFloat(updateValue);
    if (!isNaN(index) && index >= 0 && index < numbers.length && !isNaN(value)) {
      const newNumbers = [...numbers];
      newNumbers[index] = value;
      setNumbers(newNumbers);
      setUpdateIndex('');
      setUpdateValue('');
    }
  };

  // Remove a specific number from the array
  const handleRemove = () => {
    const num = parseFloat(removeValue);
    if (!isNaN(num)) {
      setNumbers(numbers.filter(n => n !== num));
      setRemoveValue('');
    }
  };

  // Insert a number at a specific index
  const handleInsert = () => {
    const index = parseInt(insertIndex);
    const value = parseFloat(insertValue);
    if (!isNaN(index) && index >= 0 && index <= numbers.length && !isNaN(value)) {
      const newNumbers = [...numbers];
      newNumbers.splice(index, 0, value);
      setNumbers(newNumbers);
      setInsertIndex('');
    }
  };

  // Update all values in the array (increase each number by 10)
  const handleUpdateAll = () => {
    setNumbers(numbers.map(n => n + 10));
  };

  return (
    <div className="array-manager">
      <h1>Array Manager</h1>
      
      {numbers.length > 20 && (
        <div className="warning">
          ⚠️ Message limit exceeded
        </div>
      )}

      <div className="array-display">
        <h2>Current Array:</h2>
        <div className="array-content">
          [{numbers.join(', ')}]
        </div>
        <div className="array-info">
          Length: {numbers.length}
        </div>
      </div>

      <div className="operations">
        {/* Add to end */}
        <div className="operation-card">
          <h3>Add to End</h3>
          <input
            type="number"
            placeholder="Enter number"
            value={addValue}
            onChange={(e) => setAddValue(e.target.value)}
          />
          <button onClick={handleAdd}>Add</button>
        </div>

        {/* Update at index */}
        <div className="operation-card">
          <h3>Update at Index</h3>
          <input
            type="number"
            placeholder="Index"
            value={updateIndex}
            onChange={(e) => setUpdateIndex(e.target.value)}
          />
          <input
            type="number"
            placeholder="New value"
            value={updateValue}
            onChange={(e) => setUpdateValue(e.target.value)}
          />
          <button onClick={handleUpdate}>Update</button>
        </div>

        {/* Remove value */}
        <div className="operation-card">
          <h3>Remove Value</h3>
          <input
            type="number"
            placeholder="Number to remove"
            value={removeValue}
            onChange={(e) => setRemoveValue(e.target.value)}
          />
          <button onClick={handleRemove}>Remove</button>
        </div>

        {/* Insert at index */}
        <div className="operation-card">
          <h3>Insert at Index</h3>
          <input
            type="number"
            placeholder="Index"
            value={insertIndex}
            onChange={(e) => setInsertIndex(e.target.value)}
          />
          <input
            type="number"
            placeholder="Value (default: 15)"
            value={insertValue}
            onChange={(e) => setInsertValue(e.target.value)}
          />
          <button onClick={handleInsert}>Insert</button>
        </div>

        {/* Update all */}
        <div className="operation-card">
          <h3>Update All Values</h3>
          <p>Increase each number by 10</p>
          <button onClick={handleUpdateAll}>Update All</button>
        </div>
      </div>
    </div>
  );
};

export default ArrayManager;

