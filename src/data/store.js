import bcrypt from "bcryptjs";

// In-memory demo data. Changes disappear when the server restarts.
export const users = [
  {
    id: "u1",
    name: "Demo User",
    email: "demo@example.com",
    // Demo password: password123
    password: await bcrypt.hash("password123", 10),
    createdAt: new Date().toISOString()
  }
];

export const products = [
  {
    id: "p1",
    name: "Wireless Headphones",
    description: "Comfortable over-ear headphones with clear sound.",
    price: 2499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p2",
    name: "Everyday Backpack",
    description: "A lightweight backpack for work and travel.",
    price: 1599,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p3",
    name: "Minimal Watch",
    description: "A clean everyday watch design.",
    price: 3299,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p4",
    name: "Ceramic Coffee Mug",
    description: "A simple ceramic mug for your daily coffee.",
    price: 399,
    category: "Home",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80"
  }
];
