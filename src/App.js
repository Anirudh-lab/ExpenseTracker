import logo from './logo.svg';
import './App.css';
import {Incomeexpense} from './components/incomeExpense.js'
import {Balance} from './components/balance.js'
import { Transactionlist } from './components/transactionList.js';
import { Addtransaction } from './components/addTransaction.js';
import { useState } from 'react';
import { GlobalProvider } from './context/GlobalState.js';


function App() {
  return (
    <GlobalProvider>
      
      <div className="container">
        <Balance />
        <Incomeexpense />
        <Transactionlist />
        <Addtransaction />
      </div>
    </GlobalProvider>
  );
}
  
export default App;
