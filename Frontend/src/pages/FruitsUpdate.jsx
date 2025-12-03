import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function FruitsUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [img, setImg] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:4000/fruits/${id}`)
      .then((res) => {
        setName(res.data[0].name);
        setImg(res.data[0].img);
        setPrice(res.data[0].price);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:4000/update/${id}`, {
        name,
        img,
        price,
      });
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleUpdate}>
        <h2>Update Fruit</h2>

        <input
          className="form-input"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-input"
          placeholder="Image URL"
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />

        <input
          className="form-input"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <div className="form-actions">
          <button className="form-button" type="submit">Update</button>
        </div>
      </form>
    </div>
  );
}

export default FruitsUpdate;
