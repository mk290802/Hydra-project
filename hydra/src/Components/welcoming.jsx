import "./Welcome.css";


const Welcoming  = ({ onContinue }) => {
  return (
    <div className="Welcome">
      <h1>Welcome to Hydra Budgeting</h1>
      <p>Hydra's got your wallet.</p>
      <button onClick={onContinue}>
        Lets get your money in order!
      </button>
    </div>
  );
};

export default Welcome;
