import React, { useRef, useState } from "react";
import { type Shape2D, type ShapeType } from "../types/shapes";

interface Props {
  shapeType: ShapeType;
  setShape: (shape: Shape2D | null) => void;
}

const Canvas2D: React.FC<Props> = ({ shapeType, setShape }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [start, setStart] = useState<{ x: number; y: number } | null>(null);

  const getMousePos = (e: React.MouseEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };

    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setStart(getMousePos(e));
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!start || !canvasRef.current) return;

    const end = getMousePos(e);
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, 800, 500);

    let shape: Shape2D | null = null;

    if (shapeType === "rectangle") {
      const width = end.x - start.x;
      const height = end.y - start.y;

      ctx.strokeRect(start.x, start.y, width, height);

      shape = { type: "rectangle", x: start.x, y: start.y, width, height };
    }

    if (shapeType === "square") {
      const size = Math.max(end.x - start.x, end.y - start.y);

      ctx.strokeRect(start.x, start.y, size, size);

      shape = { type: "square", x: start.x, y: start.y, size };
    }

    if (shapeType === "circle") {
      const radius = Math.hypot(end.x - start.x, end.y - start.y);

      ctx.beginPath();
      ctx.arc(start.x, start.y, radius, 0, Math.PI * 2);
      ctx.stroke();

      shape = { type: "circle", x: start.x, y: start.y, radius };
    }

    setShape(shape);
    setStart(null);
  };

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={500}
      style={{ border: "1px solid black" }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    />
  );
};

export default Canvas2D;