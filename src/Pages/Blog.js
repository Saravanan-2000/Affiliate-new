import React from "react";
import "./Blog.css"; // we'll add custom styles

const blogs = [
  {
    id: 1,
    title: "Top 10 Must-Have Gadgets in 2025",
    summary: "Discover the latest tech gadgets that make your life easier and smarter.",
    link: "https://medium.com/@sarvanthalacr/top-5-must-have-tech-gadgets-in-2025-8e50bddda7eb"
  },
  {
    id: 2,
    title: "Best Laptops for Programmers in India",
    summary: "We compare the best laptops for developers in 2025 – performance vs price.",
    link: "https://medium.com/your-article-link"
  },
  {
    id: 3,
    title: "Smart Home Devices You Need",
    summary: "Transform your home with these affordable smart devices.",
    link: "https://medium.com/your-article-link"
  },
];

function Blog() {
  return (
    <div className="blog-container">
      <h1 className="blog-title">Our Tech Blogs</h1>
      <div className="blog-grid">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">
            <h3>{blog.title}</h3>
            <p>{blog.summary}</p>
            <a href={blog.link} target="_blank" rel="noopener noreferrer">
              <button className="blog-btn">Read More</button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
