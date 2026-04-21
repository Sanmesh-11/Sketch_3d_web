import React, { useState } from "react";
import Canvas2D from "./components/Canvas2D";
import Toolbar from "./components/Toolbar";
import ThreeScene from "./components/ThreeScene";
import { type Shape2D, type ShapeType } from "./types/shapes";

const App: React.FC = () => {
  const [shapeType, setShapeType] = useState<ShapeType>("rectangle");
  const [shape, setShape] = useState<Shape2D | null>(null);
  const [show3D, setShow3D] = useState(false);

  const handleConvert = () => {
    if (shape) setShow3D(true);
  };

  return (
    <div>
      <Toolbar
        selectedShape={shapeType}
        setSelectedShape={setShapeType}
        onConvert={handleConvert}
      />

      {!show3D ? (
        <Canvas2D shapeType={shapeType} setShape={setShape} />
      ) : (
        <ThreeScene shape={shape} />
      )}
    </div>
  );
};

export default App;