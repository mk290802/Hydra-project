
import "./Welcome.css";

export default function Welcome() {
  return (
    <div className="Welcome">
      <h1>Welcome to Hydra Budgeting</h1>
      <p>Hydra's got your wallet.</p>
      <button onClick={() => alert("Lets get your money right!!")}>
        Continue
      </button>
    </div>
  );
}

