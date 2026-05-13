import React from "react";
import bg from "../assets/bg.png";

function AuthLayout({ children }) {
  return (
    <div
      className="auth-page"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="auth-overlay"></div>
      <div className="auth-container">{children}</div>
    </div>
  );
}

export default AuthLayout;