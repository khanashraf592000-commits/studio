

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
  piecesPerPack: number;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  status: 'active' | 'blocked';
  pin: string;
  shopName?: string;
  shopAddress?: string;
};

export type Permission = 'dashboard' | 'customers' | 'products' | 'stock' | 'staff' | 'contact' | 'settings' | 'orders' | 'payments' | 'reports';

export type Staff = {
    id: string;
    name: string;
    email: string;
    phone: string;
    pin: string;
    role: 'admin' | 'staff';
    permissions: Permission[];
    address: string;
    photoUrl: string;
}

export type ContactDetails = {
    phones: string[];
    emails: string[];
    address: string;
}

export type CartItem = {
    product: Product;
    quantity: number;
}

export type Order = {
    id: string;
    customer: Customer;
    items: CartItem[];
    totalAmount: number;
    totalPacks: number;
    totalPieces: number;
    invoiceDate: string;
    paymentDate: string;
    status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
    paymentMethod: 'UPI' | 'Bank Transfer';
    paymentDetails: string;
    discount?: number;
    couponCode?: string;
    adminDiscountNote?: string;
}
