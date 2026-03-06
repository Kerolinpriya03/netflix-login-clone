const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Mock user
const mockUser = {
  email: "admin@netflix.com",
  password: "123456",
};
app.post("/api/login", (req, res) => {
  console.log("Request received:", req.body);

  const { email, password } = req.body;

  if (email === mockUser.email && password === mockUser.password) {
    return res.json({
      success: true,
      message: "Login successful",
    });
  }

  res.status(401).json({
    success: false,
    message: "Invalid email or password",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});