import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./RegisterLogin.css";

function Login({ switchToRegister }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@")) {
      newErrors.email = "Enter valid email";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      // 🔥 get all users
      const users = JSON.parse(localStorage.getItem("users")) || [];

      // 🔥 find matching user
      const user = users.find(
        (u) =>
          u.email.trim().toLowerCase() === form.email.trim().toLowerCase() &&
          u.password === form.password
      );

      if (!users.length) {
        toast.error("No user found. Please register first ❗");
        return;
      }

      if (user) {
        toast.success("Login Successful 🎉");

        // 🔥 store logged-in user
        localStorage.setItem("user", JSON.stringify(user));

        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        toast.error("Invalid Credentials ❌");
      }

      setForm({
        email: "",
        password: ""
      });

      setErrors({});
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="overlay">
      <form className="card" onSubmit={handleSubmit}>
        <h2 className="title">Login</h2>

        <input
          type="email"
          name="email"
          value={form.email}
          placeholder="Email Address"
          className="input"
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          name="password"
          value={form.password}
          placeholder="Password"
          className="input"
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button className="button">Login</button>

        <p className="bottomText">
          Don't have an account?{" "}
          <span className="link" onClick={switchToRegister}>
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;