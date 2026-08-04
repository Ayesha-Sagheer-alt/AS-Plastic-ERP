import React, { useState } from "react";
import "./login.css";
import {
  FaUser,
  FaLock,
  FaFingerprint,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    let error = {};

    if (!formData.username.trim()) {
      error.username = "Username is required";
    }

    if (!formData.password) {
      error.password = "Password is required";
    } else if (formData.password.length < 6) {
      error.password = "Minimum 6 characters";
    }

    return error;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("Login Successful");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>AS PLASTIC ERP</h1>

        <p>Complete Business Solution</p>

        <form onSubmit={handleSubmit}>

          <div className="input-box">
            <FaUser />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          {errors.username && (
            <span className="error">{errors.username}</span>
          )}

          <div className="input-box">
            <FaLock />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />

            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {errors.password && (
            <span className="error">{errors.password}</span>
          )}

          <div className="options">

            <label>
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />
              Remember Me
            </label>

            <a href="/">Forgot Password?</a>

          </div>

          <button className="login-btn">Login</button>

        </form>

        <div className="fingerprint">
          <FaFingerprint size={60} />
          <p>Login with Fingerprint</p>
        </div>

        <div className="language">
          <button>English</button>
          <button>اردو</button>
        </div>

      </div>

    </div>
  );
}

export default Login;