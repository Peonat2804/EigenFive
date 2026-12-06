import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import ConfidenceTag from "../components/ConfidenceTag";
import { fakeStudent } from "../mocks/fakeApplication";

export default function Review() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const isExtension = state.process.includes("extension");

  const fields = [
    { key: "name", label: "Surname, given names", value: fakeStudent.name, level: "doc", source: "Passport scan, reliable read" },
    { key: "birth", label: "Date of birth", value: fakeStudent.birth, level: "doc", source: "Passport scan, reliable read" },
    { key: "passport", label: "Passport number", value: fakeStudent.passport, level: "confirm", source: "Passport scan, one character unclear" },
    { key: "university", label: "University", value: fakeStudent.university, level: "doc", source: "Enrollment certificate" },
    { key: "office", label: "Responsible office", value: `${state.city} foreigners’ office`, level: "inferred", source: "Worked out from the city you chose" },
    { key: "funding", label: "Proof of funding", value: state.answers.funding || "Blocked account", level: "answer", source: "Your answer in the questions" },
    { key: "insurance", label: "Health insurance", value: state.answers.insurance || "Public", level: "answer", source: "Your answer in the questions" },
    { key: "expiry", label: isExtension ? "Current permit expires" : "Entry visa valid until", value: state.expiry, level: "confirm", source: "Your answer. Please check it against your document" },
  ];

  const shown = fields.map((f) =>
    f.level === "confirm" && state.confirmed[f.key]
      ? { ...f, level: "answer", source: "Confirmed by you" }
      : f
  );
  const open = shown.filter((f) => f.level === "confirm").length;

  return (
    <>
      <h1>Check your draft</h1>
      <p className="lead">
        Every field shows where it came from. Fields marked “Please confirm”
        need your eyes before you continue.
      </p>
      <div className="card">
        {shown.map((f) => (
          <div className="field" key={f.key}>
            <div>
              <small>{f.label}</small>
              <strong>{f.value}</strong>
              <small>{f.source}</small>
            </div>
            {f.level === "confirm" ? (
              <div>
                <ConfidenceTag level="confirm" />
                <div style={{ marginTop: 6, textAlign: "right" }}>
                  <button
                    onClick={() =>
                      update({ confirmed: { ...state.confirmed, [f.key]: true } })
                    }
                  >
                    Confirm
                  </button>
                </div>
              </div>
            ) : (
              <ConfidenceTag level={f.level} />
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <label htmlFor="expiry">
          {isExtension ? "Permit expiry date" : "Entry visa end date"} (change it to see the deadline change)
        </label>
        <input
          id="expiry"
          type="date"
          value={state.expiry}
          onChange={(e) =>
            update({
              expiry: e.target.value || state.expiry,
              confirmed: { ...state.confirmed, expiry: false },
            })
          }
        />
      </div>

      <div className="row">
        <button onClick={() => navigate("/interview")}>Back</button>
        <button className="primary" disabled={open > 0} onClick={() => navigate("/result")}>
          {open > 0 ? `${open} to confirm` : "Looks right. Continue"}
        </button>
      </div>
    </>
  );
}