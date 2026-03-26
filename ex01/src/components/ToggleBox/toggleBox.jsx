// src/components/ToggleBox/ToggleBox.jsx

import { useState } from "react";

const styles = {
  active: {
    backgroundColor: "gray",
    color: "black",
    padding: "8px",
    rounded: "4px",
    mb: "8px",
  },

  inactive: {
    backgroundColor: "transparent",
    color: "red",
    padding: "10px",
    rounded: "4px",
    mb: "8px",
  }
};

export default function ToggleBox() {
  const [isSelected, setIsSelected] = useState(false);

  const handleSelected = () => {
    setIsSelected(!isSelected)
  };

  return (
    <div style={{ padding: "16px" }}>
      <p style={isSelected ? styles.active : styles.inactive}>Style me!</p>
      <button
        onClick={handleSelected}
        style={{
          cursor: "pointer",
          border: "1px solid #666",
          padding: "4px 12px",
        }}
      >
        {isSelected ? "Deactivate" : "Activate"}
      </button>
    </div>
  );
}


