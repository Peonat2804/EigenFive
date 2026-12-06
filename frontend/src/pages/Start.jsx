import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";

export default function Start() {
  const { state, update } = useAppState();
  const navigate = useNavigate();

  return (
    <>
      <h1>Get your residence paperwork ready</h1>
      <p className="lead">
        Answer a few questions once. We prepare a draft form and a checklist for
        your city. You review everything before you submit.
      </p>
      <div className="card">
        <label htmlFor="process">What do you need?</label>
        <select
          id="process"
          value={state.process}
          onChange={(e) => update({ process: e.target.value })}
        >
          <option>Residence permit application</option>
          <option>Residence permit extension</option>
        </select>

        <label htmlFor="city">Your city</label>
        <select
          id="city"
          value={state.city}
          onChange={(e) => update({ city: e.target.value })}
        >
          <option>Darmstadt</option>
          <option>Frankfurt</option>
          <option>Dieburg</option>
        </select>

        <button className="primary" onClick={() => navigate("/upload")}>
          Start application
        </button>
      </div>
      <p className="note">
        This is a draft helper, not legal advice. The foreigners’ office decides.
      </p>
    </>
  );
}