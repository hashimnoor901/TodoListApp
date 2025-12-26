import './App.css';
import React from 'react';
import { useState } from 'react';
import AppName from './components/AppName';
import AddItem from './components/AddItem';
import TodoItems from './components/TodoItems';
import WelcomMessage from './components/WelcomMessage';
function App() {
const dummyItems = [
  { name: 'Buy Groceries', date: '2025-12-28' },
  { name: 'React Project Meeting', date: '2025-12-29' },
  { name: 'Gym Workout', date: '2025-12-30' },
  { name: 'Pay Electricity Bill', date: '2025-12-31' },
  { name: 'New Year Celebration', date: '2025-01-01' }, 
];
  const [todoItems,setTodoItems]=useState(
dummyItems
  );

const handleNewItems = (itemName, itemDueDate)=>{
    console.log('New Item Added:',itemName,itemDueDate);
    const newItems = [...todoItems,{name:itemName,date:itemDueDate}]
    setTodoItems(newItems);
}
const handleDeteleItem = (name)=>{
    const filteredItems  = todoItems.filter((item)=> item.name !== name)
    setTodoItems(filteredItems)
}

  return (
    <div className="App">
      <AppName />
      <AddItem  handleNewItems={handleNewItems}  />
      {todoItems.length === 0 &&    <WelcomMessage />}
         <TodoItems todoItems={todoItems} handleDeteleItem={handleDeteleItem}  />

    </div>
  );
}

export default App;
