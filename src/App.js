import logo from './logo.svg';
import './App.css';
import {Incomeexpense} from './components/incomeExpense.js'
import {Balance} from './components/balance.js'
import { Transactionlist } from './components/transactionList.js';
import { Addtransaction } from './components/addTransaction.js';
import { useState } from 'react';

const initialTodos = [
  {
    id: 'a',
    task: 'Learn React',
    complete: true,
  },
  {
    id: 'b',
    task: 'Learn Firebase',
    complete: true,
  },
  {
    id: 'c',
    task: 'Learn GraphQL',
    complete: false,
  },
];
function App() {
  const [task,setTask]=useState('');
  const [todos,setTodos]=useState(initialTodos);
  function handleinput(event){
    setTask(event.target.value);
  }
  function handleSubmit(event){
    if(task){
      setTodos([...todos,{id:'4',task:task,complete:'true'}])
    }
    setTask('')
    event.preventDefault();
  }
  function handleChangeCheckbox(id){
    setTodos(todos.map(todo=>{
      if(todo.id==id){
        return { ...todo, complete: !todo.complete };
      }
      else{
        return todo
      }
    }))
  }
  return (
    <div>
      <div className='container'>
        <Balance/>
        <Incomeexpense/>
        <Transactionlist/>
        <ul>
          {todos.map(todo => (
          <li key={todo.id}>
            <label><input
                type="checkbox"
                checked={todo.complete}
                onChange={() => handleChangeCheckbox(todo.id)}
              />{todo.task}</label>
          </li>
          ))}
        </ul>
        <form onSubmit={handleSubmit}>
          <input type="text" value={task} onChange={handleinput}></input>
          <button type="submit">Click To Add</button>
        </form>
        <Addtransaction/>
      </div>
    </div>
  );
}

export default App;
