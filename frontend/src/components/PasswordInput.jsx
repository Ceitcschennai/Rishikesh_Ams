import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const PasswordInput = ({
  value,
  onChange,
  placeholder = "Password",
  className = "",
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        className={className}
        value={value}
        onChange={onChange}
        autoComplete="new-password"
        style={{ paddingRight: "40px", width: "100%", boxSizing: "border-box" }}
      />
      <span
        onClick={togglePassword}
        style={{
          position: "absolute",
          right: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          cursor: "pointer",
          color: "#ffffff",
          fontSize: "18px",
          zIndex: 1,
        }}
        title={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <FaEyeSlash /> : <FaEye />}
      </span>
    </div>
  );
};

export default PasswordInput;