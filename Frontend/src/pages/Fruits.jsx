import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from 'react-icons/fa';

function Fruits() {
  const [fruits, setFruits] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:4000/fruits")
      .then((res) => setFruits(res.data))
      .catch((err) => console.log("Error fetching fruits:", err));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this fruit?")) return;

    try {
      await axios.delete(`http://localhost:4000/delete/${id}`);
      setFruits(fruits.filter((item) => item.id !== id));
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? fruits.filter((item) => (item.name || "").toLowerCase().includes(normalized))
    : fruits;

  return (
    <div className="container">
      <h1>Fruits List</h1>
      <Link to="/add" className="add-btn">Add Fruit</Link>
      <input
        type="text"
        placeholder="Search fruits by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-bar"
      />
      {filtered.length === 0 ? (
        <p>No data found</p>
      ) : (
        <div className="fruit-grid">
          {filtered.map((item) => (
            <div key={item.id} className="fruit-card">
              <h3>{item.name}</h3>
              <img src={item.img} alt={item.name} />
                <p>Price: ₹{item.price}</p>
                <div className="card-actions">
                  <Link to={`/update/${item.id}`} className="edit-btn" aria-label={`Edit ${item.name}`}>
                    <FaEdit className="icon" />
                  
                  </Link>
                  <button onClick={() => handleDelete(item.id)} className="delete-btn" aria-label={`Delete ${item.name}`}>
                    <FaTrash className="icon" />
                  
                  </button>
                </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Fruits;
