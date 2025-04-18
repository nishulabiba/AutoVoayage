export type Heading = {
  heading: string;
  subHeading: string;
};
export type Inventory = {
  quantity: number;
  inStock: boolean;
};
export type Product = {
  _id: string;
  name: string;
  image: string;
  description: string;
  price: number;
  category: string;
  inventory: Inventory;
};
interface ReviewUser {
  _id: string;
  name: string;
  email: string;
}

interface ReviewCar {
  _id: string;
  name: string;
}

export interface Review {
  _id: string;
  userId: ReviewUser;
  carId: ReviewCar;
  review: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data: Product[];
}
export interface ApiResponse1 {
  success: boolean;
  message: string;
  data: Product;
}
export interface ApiResponse2 {
  success: boolean;
  message: string;
  data: Car;
}
export interface ApiResponse3 {
  success: boolean;
  message: string;
  data: Review;
}

export interface FavoriteItem {
  id: string;
}

export interface CartItem {
  _id: string;
  quantity: number;
}
export interface Theme {
  dark: boolean;
}
export type ProductType = {
  data?: Product[];
  products?: Product[];
};
export type Car = {
  _id: string;
  name: string;
  image: string;
  description: string;
  color: string;
  isElectric: boolean;
  type: "suv" | "hybrid" | "sedan";
  status: "available" | "unavailable";
  features: string[];
  pricePerHour: number;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};
export interface CheckoutFormValues {
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: "cod" | "stripe";
}
export interface CartContextType {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  favoriteItems: FavoriteItem[];
  addToCart: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeItem: (id: string) => void;
  addFavorite: (id: string) => void;
  deleteFavorite: (id: string) => void;
  calculateTotalPrice: () => number;
  totalQuantity: number;
  totalPrice: number;
  cartProducts: () => (Product | undefined)[];
  setTheme: React.Dispatch<React.SetStateAction<boolean>>;
  theme: boolean;
}
