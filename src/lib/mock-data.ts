import type { Customer, Product, Staff, ContactDetails } from './types';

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
    category: 'Menswear'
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
    category: 'Wedding'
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
    category: 'Casuals'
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
    category: 'Formals'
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
    category: 'Casuals'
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
    category: 'Ethnic'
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
    category: 'Casuals'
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
    category: 'Ethnic'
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
        permissions: ['dashboard', 'customers', 'products', 'stock', 'staff', 'contact', 'settings'],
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
        permissions: ['dashboard', 'products', 'stock'],
        address: '45 Staff Quarters, Worktown',
        photoUrl: 'https://picsum.photos/102',
    }
];

export const mockContactDetails: ContactDetails = {
    phones: ['9876543210', '8765432109', ''],
    emails: ['contact@kingtraders.com', 'support@kingtraders.com'],
    address: '123, Commerce House, Textile Market, Surat, Gujarat - 395002',
};
