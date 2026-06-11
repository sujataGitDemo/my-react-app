import { useState } from "react";

function Arraynestedsimpleobject() {
  const [state, setState] = useState({
    character: "Outpost",
    location: "Resort",
    action: "Movement",
    makers: ["Fiona", "Beth", "Laurie"],
    facility: "Mansion"
  });

  const addMaker = () => {
    setState({
      ...state,
      makers: [...state.makers, "Caroline"]
    });
  };

  return (
    <div>
      <h3>Simple object with nested array</h3>

      <p>Character: {state.character}</p>
      <p>Location: {state.location}</p>
      <p>Action: {state.action}</p>
      <p>Facility: {state.facility}</p>

      <h3>Makers:</h3>
      <ul>
        {state.makers.map((m, index) => (
          <li key={index}>{m}</li>
        ))}
      </ul>

      <button onClick={addMaker}>
        Add Caroline
      </button>
    </div>
  );
}

export default Arraynestedsimpleobject;