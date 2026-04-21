import React from "react";
import { type ShapeType } from "../types/shapes";

interface Props {
  selectedShape: ShapeType;
  setSelectedShape: (shape: ShapeType) => void;
  onConvert: () => void;
}

const Toolbar: React.FC<Props> = ({
  selectedShape,
  setSelectedShape,
  onConvert,
}) => {
  const getStyle = (shape: ShapeType) => ({
    marginRight: "10px",
    padding: "8px 12px",
    backgroundColor: selectedShape === shape ? "#4CAF50" : "#fff",
    color: selectedShape === shape ? "#fff" : "#000",
    border: "1px solid #ccc",
    cursor: "pointer",
  });

  return (
    <div style={{ padding: "10px", background: "#eee" }}>
      <button style={getStyle("rectangle")} onClick={() => setSelectedShape("rectangle")}>
        Rectangle
      </button>

      <button style={getStyle("square")} onClick={() => setSelectedShape("square")}>
        Square
      </button>

      <button style={getStyle("circle")} onClick={() => setSelectedShape("circle")}>
        Circle
      </button>

      <button onClick={onConvert} style={{ marginLeft: "20px" }}>
        Convert to 3D
      </button>
    </div>
  );
};

export default Toolbar;