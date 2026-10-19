import "./welcoming.css";

export default function Welcome() {
    return (
        <div className="welcome">
            <h1>Welcome to Hydra Budgeting</h1>
            <p>Take control of your money, one drop at a time.</p>
            <button onClick={() => alert("Continue clicked!")}>Continue</button>
        </div>
    );
}
