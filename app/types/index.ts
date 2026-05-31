// Интерфейс элемента меню
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "Закуски" | "Основные блюда" | "Десерты" | "Напитки";
  image: string;
}

// Интерфейс элемента корзины
export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

// Интерфейс информации о ресторане
export interface RestaurantInfo {
  name: string;
  address: string;
  phone: string;
  workHours: string;
}

// Интерфейс данных заказа
export interface OrderData {
  items: CartItem[];
  total: number;
  customerName: string;
}
