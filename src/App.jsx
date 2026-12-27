import './App.css'
import {useState} from "react";


function Header(props){
  return <h1>{props.title}</h1>
}
function TransactionManager(){
  const [transactions,setTransactions]=useState([])

  const sampleTransaction=[
    {
            id: 1,
            title: "Shopping",
            amount: 2000
        },
        {
            id: 2,
            title: "Food",
            amount: 500
        }
  ];
  function addTransaction() {

    const newTransaction = sampleTransaction[transactions.length];
    if(!newTransaction)return;

    setTransactions(prev => [...prev, newTransaction]);
  } 

  function deleteTransaction(id){
    setTransactions(prev=>prev.filter(transaction=>transaction.id!=id))
  }
  return(
    <div>
      <h1>Transaction History</h1>
      <button onClick={addTransaction} disabled={transactions.length>=sampleTransaction.length}>
        Add Transaction
      </button>  
    {
      transactions.length===0?
      <h1>No Transaction Available</h1>
      :
      transactions.map(transaction=>(
        <div key={transaction.id}>
          <h3>Title:{transaction.title}</h3>
          <p>Amount:{transaction.amount}</p>
          <button onClick={()=>deleteTransaction(transaction.id)}>
      Delete Transaction
    </button>
        </div>
        
      ))
    }
    
    </div>
  );
}

function Counter(){
  const [count,setCount]=useState(0);
  return( 
    <div>
      <h2>Total Transaction:{count}</h2>
        <button onClick={()=>setCount(count+1)}>
          Click Me
        </button>
        <button onClick={()=>setCount(0)}>
          Reset
        </button>
    </div>
  );
}
function App() {

  return(
    <div>
      <Header title="Transaction-History" />
      <Header title="My Dashboard" />
      <p>Welcome To my First React App</p>
      <Counter />
      <TransactionManager />
    </div>
  );
}

export default App
