
import { ShapeType, ShapeCategory, ShapeConfig, Question } from './types';

export const SHAPES: ShapeConfig[] = [
  {
    id: 'square',
    name: 'Square',
    category: ShapeCategory.TWO_D,
    dimensions: [
      { name: 'side', label: 'Side Length', min: 1, max: 20, step: 0.5, value: 5, unit: 'cm' }
    ],
    formulas: {
      primary: 'Area = side × side',
      secondary: 'Perimeter = 4 × side'
    },
    explanation: 'A square is a flat shape with four equal sides and four right angles. Area is the space inside.'
  },
  {
    id: 'rectangle',
    name: 'Rectangle',
    category: ShapeCategory.TWO_D,
    dimensions: [
      { name: 'length', label: 'Length', min: 1, max: 20, step: 0.5, value: 10, unit: 'cm' },
      { name: 'width', label: 'Width', min: 1, max: 20, step: 0.5, value: 6, unit: 'cm' }
    ],
    formulas: {
      primary: 'Area = length × width',
      secondary: 'Perimeter = 2(length + width)'
    },
    explanation: 'A rectangle is a four-sided shape where opposite sides are equal and all angles are right angles.'
  },
  {
    id: 'triangle',
    name: 'Triangle',
    category: ShapeCategory.TWO_D,
    dimensions: [
      { name: 'base', label: 'Base', min: 1, max: 20, step: 0.5, value: 8, unit: 'cm' },
      { name: 'height', label: 'Height', min: 1, max: 20, step: 0.5, value: 6, unit: 'cm' }
    ],
    formulas: {
      primary: 'Area = ½ × base × height'
    },
    explanation: 'A triangle is a three-sided flat shape. Its area is exactly half of a rectangle with the same base and height!'
  },
  {
    id: 'circle',
    name: 'Circle',
    category: ShapeCategory.TWO_D,
    dimensions: [
      { name: 'radius', label: 'Radius', min: 1, max: 15, step: 0.5, value: 5, unit: 'cm' }
    ],
    formulas: {
      primary: 'Area = π × r²',
      secondary: 'Circumference = 2 × π × r'
    },
    explanation: 'A circle is perfectly round. The radius (r) is the distance from the center to any point on the edge.'
  },
  {
    id: 'parallelogram',
    name: 'Parallelogram',
    category: ShapeCategory.TWO_D,
    dimensions: [
      { name: 'base', label: 'Base', min: 1, max: 20, step: 0.5, value: 10, unit: 'cm' },
      { name: 'height', label: 'Height', min: 1, max: 20, step: 0.5, value: 6, unit: 'cm' }
    ],
    formulas: {
      primary: 'Area = base × height'
    },
    explanation: 'A parallelogram is like a tilted rectangle. Opposite sides are parallel and equal.'
  },
  {
    id: 'trapezium',
    name: 'Trapezium',
    category: ShapeCategory.TWO_D,
    dimensions: [
      { name: 'a', label: 'Top Base (a)', min: 1, max: 20, step: 0.5, value: 6, unit: 'cm' },
      { name: 'b', label: 'Bottom Base (b)', min: 1, max: 20, step: 0.5, value: 10, unit: 'cm' },
      { name: 'height', label: 'Height', min: 1, max: 20, step: 0.5, value: 5, unit: 'cm' }
    ],
    formulas: {
      primary: 'Area = ½(a + b) × h'
    },
    explanation: 'A trapezium (or trapezoid) is a 4-sided shape with at least one pair of parallel sides.'
  },
  {
    id: 'cube',
    name: 'Cube',
    category: ShapeCategory.THREE_D,
    dimensions: [
      { name: 'side', label: 'Side Length', min: 1, max: 15, step: 1, value: 4, unit: 'cm' }
    ],
    formulas: {
      primary: 'Volume = side³',
      secondary: 'Surface Area = 6 × side²'
    },
    explanation: 'A cube is a 3D box where all 6 faces are equal squares. Volume tells us how much it can hold.'
  },
  {
    id: 'cuboid',
    name: 'Cuboid',
    category: ShapeCategory.THREE_D,
    dimensions: [
      { name: 'length', label: 'Length', min: 1, max: 15, step: 1, value: 8, unit: 'cm' },
      { name: 'width', label: 'Width', min: 1, max: 15, step: 1, value: 5, unit: 'cm' },
      { name: 'height', label: 'Height', min: 1, max: 15, step: 1, value: 4, unit: 'cm' }
    ],
    formulas: {
      primary: 'Volume = l × w × h',
      secondary: 'Surface Area = 2(lw + wh + hl)'
    },
    explanation: 'A cuboid is a 3D shape like a shoebox. Its volume is found by multiplying its three dimensions.'
  },
  {
    id: 'cylinder',
    name: 'Cylinder',
    category: ShapeCategory.THREE_D,
    dimensions: [
      { name: 'radius', label: 'Radius', min: 1, max: 10, step: 0.5, value: 3, unit: 'cm' },
      { name: 'height', label: 'Height', min: 1, max: 20, step: 1, value: 10, unit: 'cm' }
    ],
    formulas: {
      primary: 'Volume = πr²h',
      secondary: 'Surface Area = 2πr(r + h)'
    },
    explanation: 'Think of a cylinder like a soda can. It has two flat circular ends and one curved surface.'
  },
  {
    id: 'cone',
    name: 'Cone',
    category: ShapeCategory.THREE_D,
    dimensions: [
      { name: 'radius', label: 'Radius', min: 1, max: 10, step: 0.5, value: 4, unit: 'cm' },
      { name: 'height', label: 'Height', min: 1, max: 20, step: 1, value: 8, unit: 'cm' }
    ],
    formulas: {
      primary: 'Volume = ⅓πr²h',
      secondary: 'Surface Area = πr(r + l)'
    },
    explanation: 'A cone has a circular base and tapers to a single point. Think of an ice cream cone!'
  },
  {
    id: 'sphere',
    name: 'Sphere',
    category: ShapeCategory.THREE_D,
    dimensions: [
      { name: 'radius', label: 'Radius', min: 1, max: 15, step: 1, value: 6, unit: 'cm' }
    ],
    formulas: {
      primary: 'Volume = ⁴⁄₃πr³',
      secondary: 'Surface Area = 4πr²'
    },
    explanation: 'A sphere is a perfectly round 3D object, like a basketball. Every point on the surface is at radius (r) from the center.'
  },
  {
    id: 'hemisphere',
    name: 'Hemisphere',
    category: ShapeCategory.THREE_D,
    dimensions: [
      { name: 'radius', label: 'Radius', min: 1, max: 15, step: 1, value: 6, unit: 'cm' }
    ],
    formulas: {
      primary: 'Volume = ⅔πr³',
      secondary: 'Surface Area = 3πr²'
    },
    explanation: 'A hemisphere is exactly half of a sphere. Think of a bowl!'
  }
];

export const PRACTICE_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Find the area of a square with side 6 cm",
    answer: 36,
    unit: "cm²",
    steps: ["Area = side × side", "Area = 6 × 6", "Area = 36 cm²"]
  },
  {
    id: 2,
    text: "Find the perimeter of a rectangle with length 8 cm and width 5 cm",
    answer: 26,
    unit: "cm",
    steps: ["Perimeter = 2(length + width)", "Perimeter = 2(8 + 5)", "Perimeter = 2(13)", "Perimeter = 26 cm"]
  },
  {
    id: 3,
    text: "Find the area of a triangle with base 10 cm and height 6 cm",
    answer: 30,
    unit: "cm²",
    steps: ["Area = ½ × base × height", "Area = ½ × 10 × 6", "Area = 5 × 6", "Area = 30 cm²"]
  },
  {
    id: 4,
    text: "Find the area of a circle with radius 7 cm (Use π = 22/7)",
    answer: 154,
    unit: "cm²",
    steps: ["Area = π × r²", "Area = 22/7 × 7 × 7", "Area = 22 × 7", "Area = 154 cm²"]
  },
  {
    id: 5,
    text: "Find the volume of a cube with side 4 cm",
    answer: 64,
    unit: "cm³",
    steps: ["Volume = side³", "Volume = 4 × 4 × 4", "Volume = 64 cm³"]
  },
  {
    id: 6,
    text: "Find the volume of a cuboid 5 × 4 × 3 cm",
    answer: 60,
    unit: "cm³",
    steps: ["Volume = length × width × height", "Volume = 5 × 4 × 3", "Volume = 60 cm³"]
  },
  {
    id: 7,
    text: "Find the volume of a cylinder with radius 3 cm and height 7 cm (Use π = 22/7)",
    answer: 198,
    unit: "cm³",
    steps: ["Volume = πr²h", "Volume = 22/7 × 3² × 7", "Volume = 22/7 × 9 × 7", "Volume = 22 × 9", "Volume = 198 cm³"]
  },
  {
    id: 8,
    text: "Find the surface area of a cube with side 5 cm",
    answer: 150,
    unit: "cm²",
    steps: ["Surface Area = 6 × side²", "Surface Area = 6 × 5²", "Surface Area = 6 × 25", "Surface Area = 150 cm²"]
  },
  {
    id: 9,
    text: "Find the volume of a sphere with radius 7 cm (Use π = 22/7, Rounded to nearest integer)",
    answer: 1437,
    unit: "cm³",
    steps: ["Volume = ⁴⁄₃πr³", "Volume = ⁴⁄₃ × 22/7 × 7³", "Volume = ⁴⁄₃ × 22 × 49", "Volume = 4312 / 3", "Volume ≈ 1437 cm³"]
  },
  {
    id: 10,
    text: "Find the curved surface area of a cone with r = 3 cm, slant height l = 5 cm (Use π = 3.14)",
    answer: 47.1,
    unit: "cm²",
    steps: ["CSA = π × r × l", "CSA = 3.14 × 3 × 5", "CSA = 3.14 × 15", "CSA = 47.1 cm²"]
  }
];
