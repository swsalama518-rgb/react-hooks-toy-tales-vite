import React from "react";

function ToyCard({ toy, onDeleteToy, onLikeToy }) {
  function handleLike() {
    fetch(`http://localhost:3001/toys/${toy.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((res) => res.json())
      .then((updatedToy) => onLikeToy(updatedToy));
  }

  return (
    <div className="card" data-testid="toy-card">
      <h2>{toy.name}</h2>
      <img src={toy.image} alt={toy.name} width="200" />
      <p>{toy.likes} Likes </p>
      <button onClick={handleLike}>Like &lt;3</button>
      <button onClick={() => onDeleteToy(toy.id)}>Donate to GoodWill</button>
    </div>
  );
}

export default ToyCard;
