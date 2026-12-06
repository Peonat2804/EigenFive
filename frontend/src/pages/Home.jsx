import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";

export default function Home() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const collected = Object.values(state.checked).filter(Boolean).length;
  const total = state.process.includes("extension") ? 6 : 7;

  const status = [
    ["Draft prepared", true, "Ready to download"],
    ["Documents ready", collected === total, `${collected} of ${total} collected`],
    ["Sent to the office", state.sent, state.sent ? "You marked it as sent" : "Not sent yet"],
    ["Appointment confirmed", false, "Waiting for the office"],
    ["Decision", false, "Made by the office"],
  ];

  return (
    <>
      <h1>Welcome back</h1>
      <p className="lead">{state.process} in {state.city}.</p>
      <div className="card">
        <strong>Current status</strong>
        {status.map(([name, done, note]) => (
          <div className="field" key={name}>
            <div>
              <strong>{name}</strong>
              <small>{note}</small>
            </div>
            <span className={`tag ${done ? "tag-answer" : "tag-inferred"}`}>
              {done ? "Done" : "Open"}
            </span>
          </div>
        ))}
      </div>
      <div className="card">
        <strong>Your details</strong>
        <p className="note">Name, documents, funding, insurance, and dates.</p>
        <div className="row">
          <button className="primary" onClick={() => navigate("/review")}>Edit your details</button>
          <button onClick={() => navigate("/result")}>View checklist</button>
        </div>
      </div>
      <div className="row">
        <button onClick={() => update({ sent: !state.sent })}>
          {state.sent ? "Mark as not sent" : "Mark as sent"}
        </button>
        <button onClick={() => navigate("/")}>Start a new application</button>
      </div>
    </>
  );
}