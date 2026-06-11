import { useState } from "react";

function Simpleobject() {
  const [state, setState] = useState({
    character: "Outpost",
    location: "Resort",
    action: "Movement",
    facility: "Mansion"
  });

  const updateState = () => {
    setState({
      ...state,
      location: "Farm",
      origin: "Contemporary"
    });
  };

  return (
    <div>
      <h3>Simple Object</h3>

      <p>Character: {state.character}</p>
      <p>Location: {state.location}</p>
      <p>Action: {state.action}</p>
      <p>Facility: {state.facility}</p>
      <p>Origin: {state.origin}</p>

      <button onClick={updateState}>
        Update State
      </button>
    </div>
  );
}


export default Simpleobject;