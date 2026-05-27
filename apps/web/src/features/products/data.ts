export interface Product {
  id: string;
  name: string;
  stock: number;
  price: number;
}

export const products: Product[] = [
  { id: "1", name: "Compact BLE Reader", stock: 24, price: 129000 },
  { id: "2", name: "OCR Intake Kit", stock: 8, price: 89000 },
  { id: "3", name: "Push Campaign Pass", stock: 999, price: 19000 },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

