import { useState } from "react";
import { toast } from "react-toastify";
import "./RegisterLogin.css";

function Register({ switchToLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@")) {
      newErrors.email = "Enter valid email";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }

    if (!form.role) newErrors.role = "Please select a role";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      // 🔥 get existing users
      const users = JSON.parse(localStorage.getItem("users")) || [];

      // 🔥 check if user already exists
      const userExists = users.find((u) => u.email === form.email);

      if (userExists) {
        toast.error("User already exists ❌");
        return;
      }

      // 🔥 add new user
      users.push(form);

      localStorage.setItem("users", JSON.stringify(users));

      toast.success("Registration Successful 🎉");

      setForm({
        name: "",
        email: "",
        password: "",
        role: ""
      });

      setErrors({});
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="overlay">
      <form className="card" onSubmit={handleSubmit}>
        <h2 className="title">Create Account</h2>

        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="Full Name"
          className="input"
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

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

        <select
          name="role"
          value={form.role}
          className="input"
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="recruiter">Recruiter</option>
        </select>
        {errors.role && <p className="error">{errors.role}</p>}

        <button className="button">Create Account</button>

        <p className="bottomText">
          Already have an account? <span className="link" onClick={switchToLogin}>Login</span>
        </p>
      </form>
    </div>
  );
}

export default Register;