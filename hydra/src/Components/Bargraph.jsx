
import Navbar from './navbar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from "recharts"

import '../App.css'


const data = [
    { category: "Groceries", amount: 250 },
    { category: "Entertainment", amount: 450 },
    { category: "GoingOut", amount: 70 },
    { category: "Utilities", amount: 140 },
    { category: "Travel", amount: 160 },
    { category: "EatingOut", amount: 280 }

]


const Bargraph = () => {
    return (
        <div>
            <Navbar />
            <input
                type="search"
                placeholder="Search...X"


                style={{
                    background: "#F9FAFB",
                    border: "1px solid #E2E4E8",
                    borderRadius: "20px",
                    padding: "8px 14px",
                    color: "#374151",
                    outline: "none",
                    position: "relative", 
                    left: "40%", 
                    width: "20vw"
                }}
            />
            <div style={{ position: "relative", width: "14vw" }}>
                <h1 style={{ color: "white", fontSize: "20px", fontFamily: "ui-rounded", marginBottom: "-30px" }}> Welcome!</h1>
                <h2 style={{ color: "white", fontFamily: "initial", fontSize: "50px", marginBottom: "-30px" }}> Monthly </h2>
                <h2 style={{ color: "white", fontFamily: "initial", fontSize: "50px", marginBottom: "-30px" }}> Budget </h2>
            </div>

            <div style={{ position: "relative", left: "25%", width: "50%", height: 400 }}>
                <h3 style={{ color: "white", fontSize: "24px", textAlign: "center" }}> Monthly Spending bargragh</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" stroke="whitesmoke" label={{ value: "category", position: "insideBottom", fill: "whitesmoke" }} />
                        <YAxis stroke="white" label={{ value: "amount", position: "inside", fill: "whitesmoke" }} />
                        <Tooltip />

                        <Bar dataKey="amount" name="amount" fill="whitesmoke" />

                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div style={{ position: "relative", left: "10%", top: "50px", width: "50%", textAlign: "left" }}>
                <button onClick={() => console.log("clicked")}
                    style={{ padding: "12px 28px", fontSize: 15, color: "Black", borderRadius: 999, background: "linear-gradient(to bottom, #6a8ff, #4a6fe0", boxShadow: "0 6px 14px rgba(0,0,0,4)", cursor: "pointer" }}
                > Check Monthly Budget</button>
            </div>
        </div>
    );
};

export default Bargraph