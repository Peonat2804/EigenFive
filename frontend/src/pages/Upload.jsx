import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";

const documents = [
  { key: "passport", name: "Passport", hint: "Photo page with the two lines at the bottom" },
  { key: "certificate", name: "Enrollment certificate", hint: "PDF from your university" },
];

export default function Upload() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const ready = state.scanned.passport && state.scanned.certificate;

  const useSample = (key) =>
    update({ scanned: { ...state.scanned, [key]: true } });

  return (
    <>
      <h1>Add your documents</h1>
      <p className="lead">
        We read your name, birth date, and study details so you don’t type them
        again. In this demo, no real file is uploaded.
      </p>
      {documents.map((d) => (
        <div className="drop" key={d.key}>
          <div>
            <strong>{d.name}</strong>
            <div className="note">{d.hint}</div>
          </div>
          {state.scanned[d.key] ? (
            <strong>Read ✓</strong>
          ) : (
            <button onClick={() => useSample(d.key)}>Use sample file</button>
          )}
        </div>
      ))}
      <div className="row">
        <button onClick={() => navigate("/")}>Back</button>
        <button className="primary" disabled={!ready} onClick={() => navigate("/interview")}>
          Continue
        </button>
      </div>
    </>
  );
}