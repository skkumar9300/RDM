export interface PackSizeOption {
  size: string; // e.g. '100g' | '200g' | '500g' | '1kg' | '2kg' | '1 Packet' | 'Pack of 5' | '10 Pieces'
  price: number;
  originalPrice?: number;
  popular?: boolean;
  stockPerPack?: number;
}

export type ProductType = 'masala' | 'grocery';

export interface Category {
  id: number;
  name: string;
  productType: ProductType;
  description: string;
  image: string;
}

export type CatalogCategory = Category & { productCount: number };

export interface Shopkeeper {
  id: number;
  shopName: string;
  ownerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin: string;
}

export interface SpiceProduct {
  id: string;
  name: string;
  subtitle: string;
  origin: string;
  productType?: ProductType; // 'masala' | 'grocery'
  categoryId?: number;
  featured?: boolean;
  category: string;
  image: string;
  altText: string;
  badges: string[];
  pungency?: 'Mild Aromatic' | 'Medium Spicy' | 'Extra Fiery Kashmiri Hot';
  packSizes: PackSizeOption[];
  defaultPackSize: string;
  stockKg: number;
  agmarkBatch: string;
  sku: string;
  curcuminOrVolatile?: string;
  millingTemp?: string;
  fssaiLic?: string;
  description: string;
  sensoryProfile?: {
    aroma: string;
    flavor: string;
    culinaryUse: string;
  };
  ingredients?: string;
  storage?: string;
  shelfLife?: string;
  unitType?: 'weight' | 'pieces' | 'packets';
}

export interface CartItem {
  productId: string;
  product: SpiceProduct;
  selectedPackSize: string;
  pricePerUnit: number;
  quantity: number;
}

export interface OrderItem {
  productId?: string | null;
  productName: string;
  packSize: string;
  quantity: number;
  price: number;
}

export const orderStatuses = ['Pending WhatsApp Confirmation', 'Packed & Dispatched', 'In Transit', 'Delivered'] as const;

export interface CustomerOrder {
  id: string; // e.g. '#RDM-8941'
  customerId?: string | null;
  customerName: string;
  shopName?: string;
  phone: string;
  alternatePhone?: string;
  address: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: 'WhatsApp UPI / Cash on Delivery' | 'Prepaid UPI' | 'Prepaid (Razorpay)';
  orderDate: string;
  status: typeof orderStatuses[number];
  channel: 'Direct WhatsApp Order' | 'SpeedPost India' | 'Website Cart';
  trackingNumber?: string;
  shopkeeperId?: number | null;
}

export type DashboardOrder = Pick<CustomerOrder, 'id' | 'customerName' | 'orderDate' | 'status' | 'totalAmount'>;

export interface AdminDashboard {
  categories: number;
  products: number;
  shopkeepers: number;
  orders: number;
  pendingOrders: number;
  orderValue: number;
  customers: number;
  activity: { date: string; orders: number; value: number }[];
  bestSellers: { name: string; units: number }[];
  topCustomers: { name: string; orders: number }[];
  recentOrders: DashboardOrder[];
}

export type DeliveryDetails = Pick<CustomerOrder,
  'customerName' | 'shopName' | 'phone' | 'alternatePhone' | 'address' | 'landmark' | 'city' | 'state' | 'pincode'>;

export interface CustomerUser {
  id: string;
  name: string;
  phone: string;
  shopName: string;
  deliveryPhone: string;
  alternatePhone: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
}

export type ActiveView = 'home' | 'collection' | 'masala' | 'grocery' | 'product-detail' | 'cart' | 'checkout' | 'admin';
