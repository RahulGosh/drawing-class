import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState(""); // State for email error
  const [passwordError, setPasswordError] = useState(""); // State for password error
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Reset error messages
    setEmailError("");
    setPasswordError("");

    // Predefined credentials
    const predefinedEmail = "admin@gmail.com";
    const predefinedPassword = "admin1234";

    // Validation checks
    if (email !== predefinedEmail) {
      setEmailError("Incorrect email address.");
    }
    if (password !== predefinedPassword) {
      setPasswordError("Incorrect password.");
    }

    // If both email and password are correct, redirect to /admin/users
    if (email === predefinedEmail && password === predefinedPassword) {
      navigate("/admin/users");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="container mx-auto p-6 max-w-sm bg-white shadow-md rounded-md">
        <h2 className="text-3xl font-semibold text-teal-600 text-center mb-6">
          Login
        </h2>

        {/* Show Alert if there's any */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-lg text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              className={`w-full p-3 border rounded-md ${emailError ? "border-red-500" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {emailError && (
              <p className="text-sm text-red-500 mt-1">{emailError}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-lg text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              className={`w-full p-3 border rounded-md ${passwordError ? "border-red-500" : ""}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {passwordError && (
              <p className="text-sm text-red-500 mt-1">{passwordError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-3 px-8 rounded-full text-xl hover:bg-teal-700 transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;