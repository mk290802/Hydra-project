
import Navbar from './navbar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import '../App.css'

const data = [
    { category: "Groceries", amount: 250 },
    { category: "Entertainment", amount: 450 },
    { category: "GoingOut", amount: 70 },
    { category: "Ulilities", amount: 140 },
    { category: "Travel", amount: 160 },
    { category: "EatingOut", amount: 280 }

]


const Bargraph = () => {
    return (
        <div>
            <Navbar />
            <h1 style={{ color: "white" }}> Welcome!</h1>
            <h2 style={{ color: "white" }}> Monthly Budget</h2>
            <div style={{ position: "relative", left: "25%", width: "50%", height: 400 }} />
            <ResponsiveContainer height="100%" width="100%" />
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="amount" fill="whitesmoke" />
            </BarChart>


        </div>

    )
}

export default Bargraph