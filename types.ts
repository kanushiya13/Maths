
export enum ShapeCategory {
  TWO_D = '2D Shapes',
  THREE_D = '3D Shapes'
}

export type ShapeType = 
  | 'square' 
  | 'rectangle' 
  | 'triangle' 
  | 'circle' 
  | 'parallelogram' 
  | 'trapezium'
  | 'cube' 
  | 'cuboid' 
  | 'cylinder' 
  | 'cone' 
  | 'sphere' 
  | 'hemisphere';

export interface Dimension {
  name: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
}

export interface ShapeConfig {
  id: ShapeType;
  name: string;
  category: ShapeCategory;
  dimensions: Dimension[];
  formulas: {
    primary: string;
    secondary?: string;
  };
  explanation: string;
}

export interface Question {
  id: number;
  text: string;
  answer: number;
  unit: string;
  steps: string[];
}
