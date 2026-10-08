import {useState} from 'react'
import Navbar from './navbar'

const MyTransactions = ({transactions ,categories ,addIncome,addMoneySpent,pageNav}) => {

    const [income ,setIncome] = useState('')
    const [incomeType, setIncomeType] = useState('')


    const [spendingAmount , setSpendingAmount] = useState('')
    const [spendingCategory,setSpendingCategory] = useState('')
     
    const handleIncome = (event) => {
        event.preventDefault()

        if (income === '' || incomeType === '' )
        
        return 

           addIncome(income,incomeType)
        
        
        setIncome('')
        setIncomeType('')}


        return (
            <div>

                <Navbar pageNav = {pageNav}/>
                <h1>Manage Transactions </h1>
                <h2>Add income</h2>
                <form onSubmit={(handleIncome)}>
                <label>Amount</label>
                <input 
                type = "text"
                value = {income}
                onChange= {(event) => 
                    setIncome(event.target.value)
            }
            />

            
            </form>


            </div>
        )
}