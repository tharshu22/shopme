import { useState } from "react";
import "./ViewProducts.css";

function ViewProducts() {

  const [products] = useState([
    {
      id: 1,
      name: "Nike Running Shoes",
      category: "Shoes",
      price: "₹3,499",
      stock: 25,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 2,
      name: "iPhone 16",
      category: "Electronics",
      price: "₹79,999",
      stock: 12,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
      id: 3,
      name: "Smart Watch",
      category: "Watches",
      price: "₹4,999",
      stock: 18,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 4,
      name: "Men's T-Shirt",
      category: "Fashion",
      price: "₹799",
      stock: 35,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    }
  ]);

  return (

    <div className="view-products">

      <h1>📦 View Products</h1>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
          </tr>

        </thead>

        <tbody>

          {products.map((item) => (

            <tr key={item.id}>

              <td>{item.id}</td>

              <td>
                <img src={item.image} alt={item.name} />
              </td>

              <td>{item.name}</td>

              <td>{item.category}</td>

              <td>{item.price}</td>

              <td>{item.stock}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default ViewProducts;