const products = [

    // ================= SHOES =================
  
    {
      id: 1,
      name: "Nike Running Shoes",
      price: "₹3,499",
      category: "shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      description: "Premium quality running shoes with breathable material, lightweight design and extra comfort for daily use."
    },
  
    {
      id: 2,
      name: "Adidas Sneakers",
      price: "₹4,299",
      category: "shoes",
      image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=500",
      description: "Comfortable Adidas sneakers with premium cushioning and stylish design."
    },
  
    {
      id: 3,
      name: "Puma Sports Shoes",
      price: "₹2,999",
      category: "shoes",
      image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500",
      description: "Lightweight Puma sports shoes suitable for sports and daily wear."
    },
  
    // ================= ELECTRONICS =================
  
    {
      id: 4,
      name: "iPhone 16",
      price: "₹79,999",
      category: "electronics",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      description: "Latest Apple iPhone with powerful performance and amazing camera."
    },
  
    {
      id: 5,
      name: "Laptop",
      price: "₹55,999",
      category: "electronics",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
      description: "High performance laptop suitable for coding, office work and gaming."
    },
  
    {
      id: 6,
      name: "Headphones",
      price: "₹2,499",
      category: "electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      description: "Wireless headphones with crystal clear sound and deep bass."
    },
  
    {
      id: 7,
      name: "Bluetooth Speaker",
      price: "₹1,999",
      category: "electronics",
      image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500",
      description: "Portable Bluetooth speaker with excellent sound quality."
    },
  
    {
      id: 8,
      name: "Wireless Mouse",
      price: "₹899",
      category: "electronics",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
      description: "Smooth and ergonomic wireless mouse for everyday productivity."
    },
  
    // ================= FASHION =================
  
    {
      id: 9,
      name: "Men's T-Shirt",
      price: "₹799",
      category: "fashion",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      description: "Soft cotton T-shirt with comfortable fit."
    },
  
    {
      id: 10,
      name: "Women's Dress",
      price: "₹1,499",
      category: "fashion",
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500",
      description: "Elegant women's dress for parties and casual occasions."
    },
  
    {
      id: 11,
      name: "Men's Jeans",
      price: "₹1,299",
      category: "fashion",
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
      description: "Premium quality denim jeans with modern fit."
    },
  
    {
      id: 12,
      name: "Casual Shirt",
      price: "₹999",
      category: "fashion",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500",
      description: "Comfortable casual shirt suitable for daily wear."
    },
  
    {
      id: 13,
      name: "Hoodie",
      price: "₹1,699",
      category: "fashion",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
      description: "Warm and stylish hoodie for winter."
    },
    // ================= WATCHES =================

    {
      id: 14,
      name: "Smart Watch",
      price: "₹4,999",
      category: "watches",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      description: "Smart watch with fitness tracking and notifications."
    },
  
    {
      id: 15,
      name: "Titan Watch",
      price: "₹2,999",
      category: "watches",
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500",
      description: "Classic Titan watch with premium build quality."
    },
  
    {
      id: 16,
      name: "Fastrack Watch",
      price: "₹2,499",
      category: "watches",
      image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500",
      description: "Stylish Fastrack watch for everyday use."
    },
  
    // ================= BEAUTY =================
  
    {
      id: 17,
      name: "Face Wash",
      price: "₹299",
      category: "beauty",
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500",
      description: "Gentle face wash suitable for all skin types."
    },
  
    {
      id: 18,
      name: "Lipstick",
      price: "₹499",
      category: "beauty",
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
      description: "Long-lasting lipstick with vibrant color."
    },
  
    {
      id: 19,
      name: "Perfume",
      price: "₹999",
      category: "beauty",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
      description: "Premium fragrance with long-lasting freshness."
    },
  
    // ================= KITCHEN =================
  
    {
      id: 20,
      name: "Mixer Grinder",
      price: "₹3,999",
      category: "kitchen",
      image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500",
      description: "Powerful mixer grinder for your kitchen."
    },
  
    {
      id: 21,
      name: "Cooking Pan",
      price: "₹899",
      category: "kitchen",
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTPdHrmQ0TTVI4SLVQjMVXVdkeJY5aLT-BorbIxO9ZC47vwiOT-yEDyiD3Y0f9OoNZpIBBX2DdOe6IyWdwIXGAeXkwQoY-of0V6xm9z2g1CTSCnCi4EoshCsUpTpwLt9QXRxwopIPwi7xI&usqp=CAc",
      description: "Non-stick cooking pan for healthy cooking."
    },
  
    {
      id: 22,
      name: "Dinner Set",
      price: "₹2,499",
      category: "kitchen",
      image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=500",
      description: "Elegant dinner set for your dining table."
    }
  
  ];
  
  export default products;