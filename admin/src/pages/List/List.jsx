import React, { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

const List = () => {
  const [list, setList] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;

  const fetchList = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/food/list`);
      console.log(response.data);

      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Error");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch list");
    }
  };

  const removeFood = async (foodId) => {
    try {
      const response = await axios.post(`${API_URL}/api/food/remove`, {
        id: foodId,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error("Error");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove item");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Foods List</p>

      {list.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#999" }}>
          <h3>No items found</h3>
          <p>Add your first food item to get started!</p>
        </div>
      ) : (
        <div className="list-table">
          <div className="list-table-format title">
            <b>Image</b>
            <b>Name</b>
            <b>Category</b>
            <b>Price</b>
            <b>Action</b>
          </div>

          {list.map((item) => (
            <div key={item._id} className="list-table-format">
              <img
                src={item.image && item.image.startsWith('http') ? item.image : `${API_URL}/images/${item.image}`}
                alt={item.name}
              />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>
              <p
                onClick={() => removeFood(item._id)}
                className="cursor"
                title="Remove item"
              >
                ×
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default List;
