import React, { useState } from 'react';

const AddItem = ({ handleNewItems }) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');

  // Styles as Objects
  const containerStyle = {
    display: 'flex',
    gap: '15px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    margin: '20px auto',
    width: '85%',
    alignItems: 'center',
    flexWrap: 'wrap' // Responsive for mobile
  };

  const inputStyle = {
    flex: '2',
    padding: '10px 15px',
    borderRadius: '8px',
    border: '1px solid #ced4da',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.3s'
  };

  const buttonStyle = {
    flex: '1',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    transition: 'background-color 0.3s ease, transform 0.2s',
  };

  return (
    <div style={containerStyle}>
      <input 
        type="text" 
        placeholder="What needs to be done?" 
        style={inputStyle}
        value={name}
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        type="date" 
        style={{...inputStyle, flex: '1'}} 
        value={date}
        onChange={(e) => setDate(e.target.value)} 
      />
      <button 
        onClick={() => {
            handleNewItems(name, date);
            setName(''); // Input clear after add
            setDate('');
        }} 
        style={buttonStyle}
        onMouseOver={(e) => e.target.style.backgroundColor = '#218838'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#28a745'}
      >
        Add Task
      </button>
    </div>
  );
}

export default AddItem;
