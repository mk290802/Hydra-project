import '../App.css'


const income = [
    { name: 'Salary', amount: 750 },
    { name: 'NASFAS', amount: 5000 },
    { name: 'Tutoring', amount: 1200 },
];

const expenses = [
    { name: 'Going Out', amount: 250 },
    { name: 'Travel', amount: 150 },
    { name: 'Groceries', amount: 850 },
    { name: 'Eating-out & Treats', amount: 350 },
    { name: 'Utilities', amount: 4500 },
];

const goal = 1000;
const sum = rows => rows.reduce((t, r) => t + r.amount, 0);
const rand = n => `R${n}`;

export default function BudgetTable() {
    const totalIncome = sum(income);
    const totalExpenses = sum(expenses);
    const savings = totalIncome - totalExpenses;

    return (
        <table className="table" style={{ color: "black", background: "white" }}>
            <thead>
                <tr className="row title">
                    <th>Budget</th>
                    <th />
                </tr>
            </thead>

            <tbody>
                <tr className="row head">
                    <td>Monthly Income</td>
                    <td />
                </tr>
                {income.map(r => (
                    <tr className="row" key={r.name}>
                        <td>{r.name}</td>
                        <td className="amt">{rand(r.amount)}</td>
                    </tr>
                ))}

                <tr className="row head">
                    <td>Expenses</td>
                    <td className="amt bold">{rand(totalExpenses)}</td>
                </tr>
                {expenses.map(r => (
                    <tr className="row" key={r.name}>
                        <td>{r.name}</td>
                        <td className="amt">{rand(r.amount)}</td>
                    </tr>
                ))}

                <tr className="row sum">
                    <td>Monthly Savings</td>
                    <td className={`amt bold ${savings < goal ? 'red' : ''}`}>{rand(savings)}</td>
                </tr>
                <tr className="row sum">
                    <td>Amount</td>
                    <td className="amt bold">{rand(totalIncome)}</td>
                </tr>
                <tr className="row sum">
                    <td>Savings Goal</td>
                    <td className="amt bold">{rand(goal)}</td>
                </tr>
            </tbody>
        </table>
    );
}

