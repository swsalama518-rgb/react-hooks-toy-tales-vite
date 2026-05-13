import React, { useEffect, useState } from "react";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [toys, setToys] = useState([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((res) => res.json())
      .then((data) => setToys(data));
  }, []);

  function handleAddToy(newToy) {
    setToys((prevToys) => [...prevToys, newToy]);
  }

  function handleDeleteToy(id) {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    }).then(() => {
      setToys((prevToys) => prevToys.filter((toy) => toy.id !== id));
    });
  }

  function handleLikeToy(updatedToy) {
    setToys((prevToys) =>
      prevToys.map((toy) => (toy.id === updatedToy.id ? updatedToy : toy))
    );
  }

  return (
    <div>
      <div id="toy-header">
        <img
          alt="toy header"
          src="https://fontmeme.com/permalink/180719/67429e6afec53d21d64643101c43f029.png"
        />
      </div>

      <div className="buttonContainer">
        <button onClick={() => setShowForm(!showForm)}>Add a Toy</button>
        {showForm && <ToyForm onAddToy={handleAddToy} />}
      </div>

      <div id="toy-collection">
        <ToyContainer
          toys={toys}
          onDeleteToy={handleDeleteToy}
          onLikeToy={handleLikeToy}
        />
      </div>
    </div>
  );
}

export default App;