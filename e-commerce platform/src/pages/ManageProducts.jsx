import { useState } from "react";
import "./ManageProducts.css";

function ManageProducts() {

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Nike Running Shoes",
      price: "₹3,499",
      category: "Shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 2,
      name: "iPhone 16",
      price: "₹79,999",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: "₹4,999",
      category: "Watches",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    }
  ]);

  const deleteProduct = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");

    if (confirmDelete) {
      setProducts(products.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="manage-products">

      <h1>📦 Manage Products</h1>

      <table>

        <thead>

          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {products.map((item) => (

            <tr key={item.id}>

              <td>
                <img src={item.image} alt={item.name} />
              </td>

              <td>{item.name}</td>

              <td>{item.category}</td>

              <td>{item.price}</td>

              <td>

                <button className="edit-btn">
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteProduct(item.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ManageProducts;