import React from "react";
import ProductCard from "../components/ProductCard.js";

function Products() {
  // Example products array (you can add as many as you want)
  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      description: "Latest iPhone with A17 Bionic chip.",
      price: 125000,
      image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch?wid=5120&hei=2880&fmt=jpeg&qlt=90&.v=1692923678659",
      link: "https://amzn.to/your-affiliate-link1",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      description: "Flagship smartphone with amazing display.",
      price: 95000,
      image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-s921bzidins/gallery/in-galaxy-s24-s921-492349-sm-s921bzidins-thumb-539474586?$344_344_PNG$",
      link: "https://amzn.to/your-affiliate-link2",
    },
    {
      id: 3,
      name: "Sony WH-1000XM5",
      description: "Noise Cancelling Headphones.",
      price: 29990,
      image: "https://m.media-amazon.com/images/I/61+g+okTfHL._SL1500_.jpg",
      link: "https://amzn.to/your-affiliate-link3",
    },
  ];

  return (
    <div style={styles.container}>
      <h1>Our Products</h1>
      <div style={styles.grid}>
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
  },
};

export default Products;
