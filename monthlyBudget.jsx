import { useState } from 'react'
import './App.css'

const budgetData = [
    { category: 'Groceries', amount: 250 },
    { category: 'Enterainment', amount: 450 },
    { category: 'Going Out', amount: 70 },
    { category: 'Utilities', amount: 140 },
    { category: 'Travel', amount: 160 },
    { category: 'Eating Out', amount: 280 }

]

const BudgetBar = ({ category, amount }) => {
    return (
        <div className="bar-container">
            <div
                className="bar"
                style={{ height: '${amount}px' }}
            />
            <span>{amount}</span>
            <p>{category}</p>
        </div>

    )

}


