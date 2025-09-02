export type Product = {
  id: string;
  styleNumber: string;
  fabric: string;
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL';
  type: string;
  price: number;
  imageUrl: string;
  stock: number;
  category: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  status: 'active' | 'blocked';
  pin: string;
};
