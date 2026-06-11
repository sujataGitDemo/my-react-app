import { useState } from "react";

function Nestedarrayofobjects() {
  const [state, setState] = useState({
    character: "Outpost",
    location: "Resort",
    action: "Movement",
    makers: [
      { id: 1, name: "Fiona", age: 60 },
      { id: 2, name: "Beth", age: 60 },
      { id: 3, name: "Laurie", age: 29 }
    ],
    facility: "Mansion"
  });

  // a. Update Fiona age
  const updateFionaAge = () => {
    setState({
      ...state,
      makers: state.makers.map((person) =>
        person.id === 1
          ? { ...person, age: 61 }
          : person
      )
    });
  };

  // b. Add Max
  const addMax = () => {
    setState({
      ...state,
      makers: [
        ...state.makers,
        { id: 4, name: "Max", age: 28 }
      ]
    });
  };

  return (
    <div>
      <h3>Simple object with nested array of objects</h3>

      <p>Character: {state.character}</p>
      <p>Location: {state.location}</p>
      <p>Action: {state.action}</p>
      <p>Facility: {state.facility}</p>

      <h3>Makers:</h3>

      {state.makers.map((person) => (
        <div key={person.id}>
          <p>ID: {person.id}</p>
          <p>Name: {person.name}</p>
          <p>Age: {person.age}</p>
          <hr />
        </div>
      ))}

      <button onClick={updateFionaAge}>
        Update Fiona Age
      </button>

      <button onClick={addMax}>
        Add Max
      </button>
    </div>
  );
}

export default Nestedarrayofobjects;