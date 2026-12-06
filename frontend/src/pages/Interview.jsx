import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";

const questions = [
  {
    key: "funding",
    text: "How do you pay for your living costs?",
    options: ["Blocked account", "Scholarship", "Declaration of support from parents", "Job income"],
    term: "Finanzierungsnachweis",
    explain:
      "The office wants proof that you can pay for your stay. A blocked account, a scholarship letter, or a signed declaration of support are common proofs.",
  },
  {
    key: "insurance",
    text: "Do you have health insurance in Germany?",
    options: ["Public (for example TK, AOK)", "Private", "Not yet"],
    term: "Krankenversicherung",
    explain:
      "Students need valid health insurance to get or extend a residence permit. Public insurance gives you a confirmation letter you can upload.",
  },
];

export default function Interview() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const q = questions[step];
  const last = step === questions.length - 1;
  const selected = state.answers[q.key];

  const choose = (value) =>
    update({ answers: { ...state.answers, [q.key]: value } });
  const next = () => (last ? navigate("/review") : setStep(step + 1));
  const back = () => (step === 0 ? navigate("/upload") : setStep(step - 1));

  return (
    <>
      <div className="progress">
        <i style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
      </div>
      <h1>{q.text}</h1>
      <details style={{ marginBottom: 20 }}>
        <summary>What does “{q.term}” mean?</summary>
        <p className="note">{q.explain}</p>
      </details>
      {q.options.map((o) => (
        <label className="option" key={o}>
          <input
            type="radio"
            name={q.key}
            checked={selected === o}
            onChange={() => choose(o)}
          />
          {o}
        </label>
      ))}
      <div className="row">
        <button onClick={back}>Back</button>
        <button className="primary" disabled={!selected} onClick={next}>
          {last ? "Review answers" : "Next question"}
        </button>
      </div>
    </>
  );
}