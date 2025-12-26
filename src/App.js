import './App.css';
import React from 'react';
import { useState } from 'react';
import AppName from './components/AppName';
import AddItem from './components/AddItem';
import TodoItems from './components/TodoItems';
import WelcomMessage from './components/WelcomMessage';
function App() {
  const dummyItems=[
    {name: 'item1', date: '2024-01-01'},
    {name: 'item2', date: '2024-01-02'},
    {name: 'item3', date: '2024-01-03'},
    {name: 'item4', date: '2024-01-04'},
    {name: 'item5', date: '2024-01-05'},
  ]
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
