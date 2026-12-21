import { GlobalContext } from "../context/GlobalState"
import { useContext } from "react"

function Transactionlist(){
    const {transactions}= useContext(GlobalContext)
    const { deleteTransaction } = useContext(GlobalContext);
    return(
        <>
        <h3>History</h3>
      <ul id="list" class="list">
        {transactions.map(transaction=>(
            <li className={transaction.amount>=0?'plus':'minus'} key={transaction.id}>
                {transaction.text} <span>{transaction.amount>=0?'+':'-'}${Math.abs(transaction.amount)}</span><button class="delete-btn" onClick={() => deleteTransaction(transaction.id)}>x</button>
            </li>
        ))}

      </ul>
      </>
    )
}
export {Transactionlist}