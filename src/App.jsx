// App.jsx
import React, { useState } from "react";

// Screens / Components
const IntakeForm = ({ onSubmit }) => (
  <div>
    <h2>Intake Form & Screener</h2>
    <button onClick={() => onSubmit("high")}>Submit High Distress</button>
    <button onClick={() => onSubmit("moderate")}>Submit Moderate Distress</button>
  </div>
);

const HighDistress = () => (
  <div>
    <h2>High Distress / Serious Risk</h2>
    <p>Alerting supervisor and displaying emergency resources...</p>
    <p>Call 988 or equivalent resource.</p>
  </div>
);

const SHPlus = ({ onFollowUp }) => (
  <div>
    <h2>Self-Help Plus (SH+)</h2>
    <p>SH+ modules placeholder</p>
    <button onClick={() => onFollowUp("neutral")}>Follow-up: Neutral/Worse</button>
    <button onClick={() => onFollowUp("improved")}>Follow-up: Improved</button>
  </div>
);

const PMPlus = ({ onSecondFollowUp }) => (
  <div>
    <h2>Psychological Management Plus (PM+)</h2>
    <p>Engagement options placeholder:</p>
    <ul>
      <li>Individual PM+</li>
      <li>Group PM+</li>
      <li>Teleinnovate Screenings</li>
    </ul>
    <button onClick={() => onSecondFollowUp("neutral")}>Second Follow-up: Neutral/Worse</button>
    <button onClick={() => onSecondFollowUp("improved")}>Second Follow-up: Improved</button>
  </div>
);

const Referral = () => (
  <div>
    <h2>Referral to Specialized Care</h2>
    <p>User is referred to therapist or specialized mental health services.</p>
  </div>
);

function App() {
  // Tracks the main stage: 'intake', 'high', 'shplus', 'pmplus', 'referral'
  const [stage, setStage] = useState("intake");

  // Intake screener result: 'high' or 'moderate'
  const [screenerResult, setScreenerResult] = useState(null);

  // First follow-up result after SH+
  const [followUp, setFollowUp] = useState(null);

  const handleIntakeSubmit = (result) => {
    setScreenerResult(result);
    if (result === "high") {
      setStage("high");
    } else {
      setStage("shplus");
    }
  };

  const handleFollowUp = (result) => {
    if (result === "neutral") {
      setStage("pmplus");
    } else {
      setStage("shplus"); // loops back to SH+ offerings
    }
  };

  const handleSecondFollowUp = (result) => {
    if (result === "neutral") {
      setStage("referral");
    } else {
      setStage("shplus"); // loops back to SH+ offerings
    }
  };

  // Render the correct screen based on the stage
  switch (stage) {
    case "intake":
      return <IntakeForm onSubmit={handleIntakeSubmit} />;
    case "high":
      return <HighDistress />;
    case "shplus":
      return <SHPlus onFollowUp={handleFollowUp} />;
    case "pmplus":
      return <PMPlus onSecondFollowUp={handleSecondFollowUp} />;
    case "referral":
      return <Referral />;
    default:
      return <IntakeForm onSubmit={handleIntakeSubmit} />;
  }
}

export default App;
