import React from 'react';

const TodoItems = ({ todoItems, handleDeteleItem }) => {
  
  const cardStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: '15px auto',
    padding: '15px 25px',
    width: '85%',
    borderRadius: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)', 
    borderLeft: '5px solid #28a745', 
    transition: 'transform 0.2s ease'
  };

  const nameStyle = {
    fontSize: '18px',
    fontWeight: '500',
    color: '#333',
    margin: '0',
    flex: '2'
  };

  const dateStyle = {
    fontSize: '14px',
    color: '#6c757d',
    margin: '0',
    flex: '1',
    textAlign: 'center'
  };

  const deleteButtonStyle = {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.3s',
    flex: '0.5'
  };

  return (
    <div style={{ paddingBottom: '20px' }}>
      {todoItems.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>No tasks added yet!</p>
      ) : (
        todoItems.map((item, index) => (
          <div 
            key={index} 
            style={cardStyle}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.01)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <h3 style={nameStyle}>{item.name}</h3>
            <p style={dateStyle}>{item.date}</p>
            <button 
              onClick={() => handleDeteleItem(item.name)} 
              style={deleteButtonStyle}
              onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TodoItems;
