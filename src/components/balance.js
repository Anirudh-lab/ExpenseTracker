import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";


function Balance(){
    const {transactions} = useContext(GlobalContext)
    let sum = 0
    const amounts = transactions.map(transaction => transaction.amount)
    for(let i =0;i<amounts.length;i++){
        sum+=amounts[i];
    }
    return(
        <div className="Balance">
            <h4>Your Balance</h4>
            <h1 id="balance">${sum.toFixed(2)}</h1>
      </div>
    );
}
export {Balance};