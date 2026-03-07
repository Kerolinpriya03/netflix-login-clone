import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import bg from "../assets/netflix-bg.png";
import logo from "../assets/netflix-logo.png";
export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
  "https://netflix-login-clone-b7ve.onrender.com/api/login",
  form
);

      setLoading(false);

      if (res.data.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          
          <img src={logo} alt="Netflix" style={styles.logo} />

          <h1 style={styles.title}>Sign In</h1>

          {error && <p style={styles.error}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email or phone number"
              style={styles.input}
              onChange={handleChange}
            />

            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                style={styles.input}
                onChange={handleChange}
              />

              <span
                style={styles.show}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            <button style={styles.button}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
  },

  overlay: {
    backgroundColor: "rgba(0,0,0,0.7)",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "rgba(0,0,0,0.85)",
    padding: "50px",
    borderRadius: "8px",
    width: "350px",
    textAlign: "center",
  },

  logo: {
    width: "120px",
    marginBottom: "20px",
  },

  title: {
    color: "white",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "4px",
    border: "none",
  },

  passwordContainer: {
    position: "relative",
  },

  show: {
    position: "absolute",
    right: "10px",
    top: "12px",
    color: "black",
    cursor: "pointer",
    fontSize: "12px",
  },

  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#E50914",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  error: {
    color: "red",
    marginBottom: "10px",
  },
};