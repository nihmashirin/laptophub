export interface Laptop {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  description: string;
  specs: {
    processor: string;
    ram: string;
    storage: string;
    graphics: string;
    screen: string;
  };
  isNewArrival?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  count?: number;
}

export interface CartItem {
  laptop: Laptop;
  quantity: number;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string;

}

export interface ContactDetails {
  storeName: string;
  subtitle: string;
  phone1: string;
  phone2: string;
  email1: string;
  email2: string;
  addressLine1: string;
  addressLine2: string;
  hoursLine1: string;
  hoursLine2: string;
  whatsappUrl: string;
  instagramUrl: string;
}

