import './App.css'
import {useState, useEffect} from "react";


function Header(props){
  return <h1>{props.title}</h1>
}

function TransactionManager(){
  const [transactions, setTransactions]=useState([]);
  const [search, setSearch]=useState("");
  const [category, setCategory]=useState("All");
  const [currentPage, setCurrentPage]=useState(1);

  const itemsPerPage=5;
  const startIndex=(currentPage-1)*itemsPerPage;

  function addTransaction(newTransaction){setTransactions(prev=>[...prev,newTransaction]);}
  function deleteTransaction(id){setTransactions(prev=>prev.filter(transaction=>transaction.id!==id));}
  const totalAmount = transactions.reduce((total, transaction) => total + transaction.amount,0);
  const filteredTransaction=transactions.filter(transaction=>{
    const matchSearches=transaction.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory=category=="All" || transaction.title===category;
    return matchSearches && matchCategory;
  }
  );
  const TotalPages=Math.ceil(filteredTransaction.length/itemsPerPage);
  const paginatedTransactions=filteredTransaction.slice(startIndex,startIndex+itemsPerPage);
  return(
    <div>
      <h2>Transaction History</h2>
      <input value={search} onChange={(event)=>{setSearch(event.target.value); setCurrentPage(1);}} placeholder='Search title'/>
      <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="All">All Transactions</option>
          <option value="Shopping">Shopping</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
      </select>
      {transactions.length === 0 ? (<p>No Transactions Available</p>) : filteredTransaction.length === 0 ? 
        (<p>No Matching Transactions Found</p>) : (
            paginatedTransactions.map(transaction => (
                <div key={transaction.id}>
                    <p>{transaction.title} ₹{transaction.amount}</p>

                    <button onClick={() => deleteTransaction(transaction.id)}>
                        Delete Transaction
                    </button>
                </div>))
        )
      }
      <div>
        <button disabled={currentPage===1} onClick={()=>setCurrentPage(prev=>prev-1)}>Previous</button>
        <button disabled={currentPage===TotalPages || TotalPages===0} onClick={()=>setCurrentPage(prev=>prev+1)}>Next</button>
      </div>
      <h3>Total Transactions Amount:{totalAmount}</h3>
      <h3>Total Transactions:{transactions.length}</h3>
      <TransactionForm onAddTransaction={addTransaction} />
    </div>
  )
}
function EffectDemo(){
  const [count,setCount]=useState(0);
  useEffect(()=>{
    document.title = `Count: ${count}`;
  },[count])
  return(
    <div>
      <h2>Count:{count}</h2>
      <button onClick={()=>setCount(count+1)}>Increase</button>
    </div>
  );
}

function APITesting(){
  const [users,setUsers]=useState([]);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  useEffect(()=> { async function loadUsers(){
      try{
        setLoading(true);
        setError("");
        const response=await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok){
          throw new Error(`HTTP Error:${response.status}`);
        }
        const data= await response.json();
        console.log(data);
        setUsers(data);
      }
      catch(err){
        setError(err.message);
        console.log("HTTP error:",{err});
      }finally{
        setLoading(false);
      }
    }loadUsers();
  },[])
  return(
    <div>
      <h2>User Management</h2>
      {/* <button onClick={loadUsers} >Fetch Users</button> */}
      
      {loading ? (
          <p>Loading users...</p>
      ):error?(
        <p>{error}</p>
      ) 
      : (
          users.map(user => (
              <div key={user.id}>
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
              </div>
          ))
      )}
    </div>
  );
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
      <EffectDemo />
      <APITesting />
    </div>
  );
}

export default App
