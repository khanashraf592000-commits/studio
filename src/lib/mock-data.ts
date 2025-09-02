

import type { Customer, Product, Staff, ContactDetails, Order } from './types';
import { addDays, format } from 'date-fns';

export const mockCustomers: Customer[] = [
  { id: '1', name: 'Aarav Sharma', email: 'aarav.sharma@example.com', phone: '9876543210', address: '123, Silk Board, Bangalore', status: 'active', pin: '123456', shopName: 'Sharma Fabrics', shopAddress: '10, Silk Market, Bangalore' },
  { id: '2', name: 'Diya Patel', email: 'diya.patel@example.com', phone: '8765432109', address: '456, Textile Market, Surat', status: 'active', pin: '567890', shopName: 'Patel Prints', shopAddress: '25, Ring Road, Surat' },
  { id: '3', name: 'Rohan Mehta', email: 'rohan.mehta@example.com', phone: '7654321098', address: '789, Apparel Park, Gurgaon', status: 'blocked', pin: '901234', shopName: 'Mehta Collections', shopAddress: '99, Udyog Vihar, Gurgaon' },
  { id: '4', name: 'Priya Singh', email: 'priya.singh@example.com', phone: '6543210987', address: '101, Fashion Street, Mumbai', status: 'active', pin: '345678', shopName: 'Singh Stylewear', shopAddress: '42, Linking Road, Mumbai' },
  { id: '5', name: 'Vikram Reddy', email: 'vikram.reddy@example.com', phone: '5432109876', address: '212, Garment Zone, Chennai', status: 'active', pin: '789012', shopName: 'Reddy Readymades', shopAddress: '8, Pondy Bazaar, Chennai' },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    styleNumber: 'KT-001',
    fabric: 'Cotton',
    size: 'L',
    type: 'Kurta',
    price: 1299,
    imageUrl: 'https://picsum.photos/400/500',
    stock: 50,
    category: 'Menswear',
    piecesPerPack: 4,
  },
  {
    id: '2',
    styleNumber: 'KT-002',
    fabric: 'Silk',
    size: 'M',
    type: 'Sherwani',
    price: 8999,
    imageUrl: 'https://picsum.photos/400/501',
    stock: 20,
    category: 'Wedding',
    piecesPerPack: 1,
  },
  {
    id: '3',
    styleNumber: 'KT-003',
    fabric: 'Linen',
    size: 'XL',
    type: 'Shirt',
    price: 1499,
    imageUrl: 'https://picsum.photos/400/502',
    stock: 75,
    category: 'Casuals',
    piecesPerPack: 6,
  },
  {
    id: '4',
    styleNumber: 'KT-004',
    fabric: 'Velvet',
    size: 'L',
    type: 'Blazer',
    price: 4500,
    imageUrl: 'https://picsum.photos/400/503',
    stock: 30,
    category: 'Formals',
    piecesPerPack: 2,
  },
  {
    id: '5',
    styleNumber: 'KT-005',
    fabric: 'Cotton',
    size: 'M',
    type: 'Trousers',
    price: 1999,
    imageUrl: 'https://picsum.photos/400/504',
    stock: 100,
    category: 'Casuals',
    piecesPerPack: 5,
  },
    {
    id: '6',
    styleNumber: 'KT-006',
    fabric: 'Brocade',
    size: 'S',
    type: 'Jacket',
    price: 3200,
    imageUrl: 'https://picsum.photos/400/505',
    stock: 40,
    category: 'Ethnic',
    piecesPerPack: 3,
  },
  {
    id: '7',
    styleNumber: 'KT-007',
    fabric: 'Denim',
    size: 'XXL',
    type: 'Jeans',
    price: 2599,
    imageUrl: 'https://picsum.photos/400/506',
    stock: 80,
    category: 'Casuals',
    piecesPerPack: 4,
  },
    {
    id: '8',
    styleNumber: 'KT-008',
    fabric: 'Khadi',
    size: 'L',
    type: 'Waistcoat',
    price: 2100,
    imageUrl: 'https://picsum.photos/400/507',
    stock: 60,
    category: 'Ethnic',
    piecesPerPack: 4,
  },
];

export const mockStaff: Staff[] = [
    {
        id: 's1',
        name: 'Karan Kapoor',
        email: 'karan.k@kingtraders.com',
        phone: '9988776655',
        pin: '432100',
        role: 'admin',
        permissions: ['dashboard', 'customers', 'products', 'stock', 'staff', 'contact', 'settings', 'orders'],
        address: '12 Admin Avenue, HQ City',
        photoUrl: 'https://picsum.photos/101',
    },
    {
        id: 's2',
        name: 'Sunita Sharma',
        email: 'sunita.s@kingtraders.com',
        phone: '9887766554',
        pin: '876543',
        role: 'staff',
        permissions: ['dashboard', 'products', 'stock', 'orders'],
        address: '45 Staff Quarters, Worktown',
        photoUrl: 'https://picsum.photos/102',
    }
];

export const mockContactDetails: ContactDetails = {
    phones: ['9876543210', '8765432109', ''],
    emails: ['contact@kingtraders.com', 'support@kingtraders.com'],
    address: '123, Commerce House, Textile Market, Surat, Gujarat - 395002',
};

export const mockOrders: Order[] = [
    {
        id: 'ORD001',
        customer: mockCustomers[1],
        items: [
            { product: mockProducts[0], quantity: 2 },
            { product: mockProducts[2], quantity: 1 },
        ],
        totalAmount: 4097,
        totalPacks: 3,
        totalPieces: 14,
        invoiceDate: '2024-07-20',
        paymentDate: '2024-07-21',
        status: 'Shipped',
        paymentMethod: 'UPI',
        paymentDetails: 'upi-12345678',
        discount: 0
    },
    {
        id: 'ORD002',
        customer: mockCustomers[3],
        items: [
            { product: mockProducts[4], quantity: 5 },
            { product: mockProducts[6], quantity: 3 },
        ],
        totalAmount: 17792,
        totalPacks: 8,
        totalPieces: 37,
        invoiceDate: '2024-07-19',
        paymentDate: '2024-07-20',
        status: 'Delivered',
        paymentMethod: 'Bank Transfer',
        paymentDetails: 'bank-98765432',
        discount: 0
    }
];

// This is a simple in-memory store. In a real app, this would be a database.
export const orderStore = {
    orders: mockOrders,
    addOrder: function(order: Omit<Order, 'id' | 'invoiceDate' | 'paymentDate' | 'status'>) {
        const today = new Date();
        const newOrder: Order = {
            ...order,
            id: `ORD${(this.orders.length + 1).toString().padStart(3, '0')}`,
            invoiceDate: format(today, 'yyyy-MM-dd'),
            paymentDate: format(addDays(today, 1), 'yyyy-MM-dd'), // Assumes payment is next day
            status: 'Pending',
            adminDiscountNote: '',
        };
        this.orders.unshift(newOrder);
    }
};
