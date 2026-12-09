
import { useState } from "react";
import "./App.css";

function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Signup Data:", formData);
    alert("Account created successfully!");
  };

  return (
    <div className="signup-page">
      <div className="signup-container">

        {/* LEFT SECTION */}
        <div className="signup-left">

          <div className="brand">
            <div className="brand-icon">🎧</div>
            <div>
              <h2>OpsDesk</h2>
              <span>IT Support Platform</span>
            </div>
          </div>

          <div className="intro-content">
            <h1>
              Create Your
              <br />
              OpsDesk Account
            </h1>

            <p>
              Join OpsDesk and start managing
              <br />
              support tickets effortlessly.
            </p>

            <div className="features">
              <div className="feature">
                <span className="check">✓</span>
                <span>Report and manage tickets</span>
              </div>

              <div className="feature">
                <span className="check">✓</span>
                <span>Track real-time progress</span>
              </div>

              <div className="feature">
                <span className="check">✓</span>
                <span>Get faster support & resolution</span>
              </div>
            </div>
          </div>

          {/* ILLUSTRATION */}
          <div className="illustration">

            <div className="floating-chat">☰</div>
            <div className="floating-check">✓</div>

            <div className="plant">🌿</div>

            <div className="laptop">
              <div className="laptop-screen">
                <span>🎧</span>
              </div>
              <div className="laptop-base"></div>
            </div>

            <div className="coffee">☕</div>
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="signup-right">

          <div className="form-card">

            <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>

              {/* FULL NAME */}
              <div className="form-group">
                <label>Full Name</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="form-group">
                <label>Email Address</label>

                <div className="input-wrapper">
                  <span className="input-icon">✉</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="form-group">
                <label>Password</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="eye-button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="form-group">
                <label>Confirm Password</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="eye-button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* SIGNUP BUTTON */}
              <button type="submit" className="signup-button">
                ♙ &nbsp; Sign Up
              </button>

            </form>

            <p className="login-text">
              Already have an account?{" "}
              <a href="/login">Login</a>
            </p>

          </div>
        </div>

     

      </div>
    </div>
  );
}

export default App;
