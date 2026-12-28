import './App.css'
import {useState} from "react";


function Header(props){
  return <h1>{props.title}</h1>
}

function TransactionManager(){
  const [transactions, setTransactions]=useState([]);
  const [search, setSearch]=useState("");
  const [category, setCategory]=useState("All");

  function addTransaction(newTransaction){setTransactions(prev=>[...prev,newTransaction]);}
  function deleteTransaction(id){setTransactions(prev=>prev.filter(transaction=>transaction.id!==id));}
  const totalAmount = transactions.reduce((total, transaction) => total + transaction.amount,0);
  const filteredTransaction=transactions.filter(transaction=>{
    const matchSearches=transaction.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory=category=="All" || transaction.title===category;
    return matchSearches && matchCategory;
  }
  );
  return(
    <div>
      <h2>Transaction History</h2>
      <input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder='Search title'/>
      <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="All">All Transactions</option>
          <option value="Shopping">Shopping</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
      </select>
      {transactions.length === 0 ? (<p>No Transactions Available</p>) : filteredTransaction.length === 0 ? 
        (<p>No Matching Transactions Found</p>) : (
            filteredTransaction.map(transaction => (
                <div key={transaction.id}>
                    <p>{transaction.title} ₹{transaction.amount}</p>

                    <button onClick={() => deleteTransaction(transaction.id)}>
                        Delete Transaction
                    </button>
                </div>))
        )
      }
      <h3>Total Transactions Amount:{totalAmount}</h3>
      <h3>Total Transactions:{transactions.length}</h3>
      <TransactionForm onAddTransaction={addTransaction} />
    </div>
  )
}

function TransactionForm({onAddTransaction}){
  const [title,setTitle]=useState("");
  const [amount,setAmount]=useState("");

  function handleSubmit(event){
    event.preventDefault();
    if(!title.trim() || amount==="" || Number(amount)<0){
      alert("Enter valid title and amount");
      return;
    }
    const trnx={id:Date.now(),title:title,amount:Number(amount)};
    onAddTransaction(trnx);
    setTitle("");
    setAmount("");
  }
  return(
    <div>
      <h2> Add Transaction</h2>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={(event)=>setTitle(event.target.value)} placeholder='Enter Title' /> 
        <input type="number" value={amount} onChange={(event)=>setAmount(event.target.value)} placeholder='Enter Amount' />
        <button type="submit">Submit</button>
      </form>
    </div>
  )

}
// function Counter(){
//   const [count,setCount]=useState(0);
//   return( 
//     <div>
//       <h2>Total Transaction:{count}</h2>
//         <button onClick={()=>setCount(count+1)}>
//           Click Me
//         </button>
//         <button onClick={()=>setCount(0)}>
//           Reset
//         </button>
//     </div>
//   );
// }
function App() {

  return(
    <div>
      <Header title="Transaction-History" />
      <Header title="My Dashboard" />
      <p>Welcome To my First React App</p>
      <TransactionManager />
    </div>
  );
}

export default App
