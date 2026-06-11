import { useState } from "react";

function Arraywithsimpleobject() {
  const [state, setState] = useState([
    {
      id: 1,
      character: "Outpost",
      location: "Resort",
      action: "Movement",
      facility: "Mansion"
    }
  ]);

  const updateArray = () => {
    setState([
      {
        ...state[0],
        location: "Farm",
        origin: "Contemporary"
      },
      {
        id: 2,
        character: "Rustic",
        location: "City"
      }
    ]);
  };

  return (
    <div>
      <h2>Array with Simple Object</h2>

      {state.map((item) => (
        <div key={item.id}>
          <p>ID: {item.id}</p>
          <p>Character: {item.character}</p>
          <p>Location: {item.location}</p>
          <p>Action: {item.action}</p>
          <p>Facility: {item.facility}</p>
          <p>Origin: {item.origin}</p>

          <hr />
        </div>
      ))}

      <button onClick={updateArray}>
        Update Array State
      </button>
    </div>
  );
}

export default Arraywithsimpleobject;