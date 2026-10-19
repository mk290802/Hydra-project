import "./welcoming.css";

export default function Welcome() {
    return (
        <div className="welcome">
            <h1>Welcome to Hydra Budgeting</h1>
            <p>Hydra's got your wallet.</p>
            <button onClick={() => alert("Continue clicked!")}>Continue</button>
        </div>
    );
}
