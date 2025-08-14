import React, { useState } from "react";
import { addMovie } from "../api/api";

export default function MovieForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await addMovie({ name, description });
      alert(`Movie created: ${res.data.name}`);
      setName("");
      setDescription("");
    } catch (err) {
      console.error(err);
      alert("Error adding movie");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Movie</h2>
      <input
        type="text"
        placeholder="Movie Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Description "
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <button type="submit">Add Movie</button>
    </form>
  );
}
