import React, { useState } from "react";
import { addScreen, deleteScreen } from "../api/api";

export default function ScreenForm() {
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await addScreen({ name, seatingCapacity: parseInt(capacity), price: parseFloat(price) });
      alert(`Screen created: ${res.data.name}`);
    } catch (err) {
      console.error(err);
      alert("Error adding screen");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await deleteScreen(id);
      alert(res.data);
    } catch (err) {
      console.error(err);
      alert("Error deleting screen");
    }
  };

  return (
    <div>
      <h2>Add Screen</h2>
      <form onSubmit={handleAdd}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Seating Capacity" value={capacity} onChange={(e) => setCapacity(e.target.value)} required />
        <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <button type="submit">Add Screen</button>
      </form>
    </div>
  );
}
