import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#F7F3EE" }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12"
        style={{ backgroundColor: "#2C4A35" }}
      >
        <div>
          <h1 className="font-serif text-3xl text-white mb-2">MindBridge</h1>
          <p style={{ color: "#7FAD8A" }} className="text-sm">
            Your private space to reflect
          </p>
        </div>

        <div className="space-y-6 animate-fade-up">
          {[
            { icon: "🔒", text: "Everything you write stays private" },
            { icon: "🧠", text: "AI insights to understand yourself better" },
            { icon: "📈", text: "Track your emotional patterns over time" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-2xl">{item.icon}</span>
              <p className="text-sm" style={{ color: "#B8D4BE" }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1 rounded-full flex-1"
              style={{ backgroundColor: i === 0 ? "#7FAD8A" : "#3D5A47" }}
            />
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden text-center mb-10">
            <h1 className="font-serif text-2xl" style={{ color: "#2C4A35" }}>
              MindBridge
            </h1>
          </div>

          <div className="animate-fade-up">
            <h2
              className="font-serif text-2xl mb-1"
              style={{ color: "#2C4A35" }}
            >
              Begin your journey
            </h2>
            <p className="text-sm mb-8" style={{ color: "#8A8078" }}>
              A few seconds to set up your private space
            </p>

            {error && (
              <div
                className="rounded-lg px-4 py-3 mb-6 text-sm"
                style={{
                  backgroundColor: "#FDF0F0",
                  color: "#C53030",
                  border: "1px solid #F5C6C6",
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                {
                  label: "Full Name",
                  name: "name",
                  type: "text",
                  placeholder: "Om Sharma",
                },
                {
                  label: "Email",
                  name: "email",
                  type: "email",
                  placeholder: "you@example.com",
                },
                {
                  label: "Password",
                  name: "password",
                  type: "password",
                  placeholder: "••••••••",
                },
              ].map((field, i) => (
                <div
                  key={field.name}
                  className={`animate-fade-up delay-${(i + 1) * 100}`}
                  style={{ opacity: 0 }}
                >
                  <label
                    className="block text-xs font-medium mb-1.5 tracking-wide uppercase"
                    style={{ color: "#8A8078" }}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1.5px solid #E4DDD5",
                      color: "#2C2420",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#3D5A47")}
                    onBlur={(e) => (e.target.style.borderColor = "#E4DDD5")}
                  />
                </div>
              ))}

              <div className="animate-fade-up delay-400" style={{ opacity: 0 }}>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl text-sm font-medium transition-all duration-200 mt-2"
                  style={{ backgroundColor: "#2C4A35", color: "#FFFFFF" }}
                  onMouseEnter={(e) => {
                    if (!isLoading) e.target.style.backgroundColor = "#3D5A47";
                  }}
                  onMouseLeave={(e) => {
                    if (!isLoading) e.target.style.backgroundColor = "#2C4A35";
                  }}
                >
                  {isLoading ? "Creating your space..." : "Create Account"}
                </button>
              </div>
            </form>

            <p
              className="text-center text-sm mt-8"
              style={{ color: "#8A8078" }}
            >
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium"
                style={{ color: "#2C4A35" }}
              >
                Sign in
              </Link>
            </p>

            <p
              className="text-center text-xs mt-6"
              style={{ color: "#C0B8B0" }}
            >
              Your thoughts are private and secure
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
