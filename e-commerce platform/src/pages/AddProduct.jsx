import { useState } from "react";
import "./AddProduct.css";

function AddProduct() {
  
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("✅ Product Added Successfully!");

    console.log(product);

    setProduct({
      name: "",
      price: "",
      category: "",
      image: "",
      description: ""
    });
  };

  return (

    <div className="add-product">

      <div className="form-container">

        <h1>Add Product</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Product Price"
            value={product.price}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Shoes</option>
            <option>Watches</option>
            <option>Beauty</option>
            <option>Home & Kitchen</option>
          </select>

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={product.image}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            rows="5"
            value={product.description}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">
            Add Product
          </button>

        </form>

      </div>

    </div>

  );
}

export default AddProduct;