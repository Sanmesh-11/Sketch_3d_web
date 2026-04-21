export type ShapeType = "rectangle" | "square" | "circle";

export interface BaseShape {
  type: ShapeType;
}

export interface Rectangle extends BaseShape {
  type: "rectangle";
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Square extends BaseShape {
  type: "square";
  x: number;
  y: number;
  size: number;
}

export interface Circle extends BaseShape {
  type: "circle";
  x: number;
  y: number;
  radius: number;
}

export type Shape2D = Rectangle | Square | Circle;