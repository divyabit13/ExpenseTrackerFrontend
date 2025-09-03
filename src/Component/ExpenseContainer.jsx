import React, { useEffect, useState } from 'react'
import Form from'./Form'
import {v4 as uid} from 'uuid'
import History from './History'
import BalanceContainer from './BalanceContainer'
import {Link} from 'react-router-dom'


function ExpenseContainer() {  

  const EXPENSE =[{
    id : uid(),
    title: "Food",
    amount : 20
  },
{
  id: uid(),
  title : "Grocery",
  amount: 100
}]

  const [expense,setExpense] = useState(EXPENSE)


  async function addExpense(title , amount){
    try {
      const newExpense = await fetch('https://expensetracker-1-vfzi.onrender.com/post',{
    method : "POST",
    headers:{"Content-type":"application/json"},
    body:JSON.stringify({title,amount}) 
    })

    const data = await newExpense.json();
    console.log(data);
     

    if(data.expense){
      setExpense([...expense,data.expense]);
    }

    } catch (error) {
      console.log("error")
    }
}

async function getExpenses(){
  const response = await fetch("https://expensetracker-1-vfzi.onrender.com/all");
  const data = await response.json();
  setExpense(data);
}

useEffect(()=>{
  getExpenses();
},[])

  async function deleteExpense(id){
     await fetch (`https://expensetracker-1-vfzi.onrender.com/all/${id}`,{
      method:"DELETE"
     });
     getExpenses();
  }

  return (
    <div className='expense-container'>
      <BalanceContainer expense ={expense}/>
        <Form addExpense={addExpense}/>
        <History expense ={expense}  deleteExpense={deleteExpense}/>    
        
    </div>
  )
}

export default ExpenseContainer