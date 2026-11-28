import React from "react";
import "./Button.css";

export default function Button({ text, className, href, newTab, variant }) {
  return (
    <div className={className}>
      <a
        className={`main-button${variant === "ghost" ? " ghost" : ""}`}
        href={href}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : undefined}
      >
        {text}
      </a>
    </div>
  );
}
