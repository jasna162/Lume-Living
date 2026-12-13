import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  color: string;
  material: string;
  image: string;
  isNew: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class ShopStateService {
  favorites: Product[] = [];
  cart: CartItem[] = [];

  toggleFavorite(product: Product): void {
    const index = this.favorites.findIndex(item => item.id === product.id);

    if (index >= 0) {
      this.favorites.splice(index, 1);
    } else {
      this.favorites.push(product);
    }
  }

  isFavorite(productId: number): boolean {
    return this.favorites.some(item => item.id === productId);
  }

  addToCart(product: Product): void {
    const item = this.cart.find(entry => entry.product.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      this.cart.push({ product, quantity: 1 });
    }
  }

  changeQuantity(productId: number, amount: number): void {
    const item = this.cart.find(entry => entry.product.id === productId);
    if (!item) return;

    item.quantity += amount;
    if (item.quantity <= 0) {
      this.removeFromCart(productId);
    }
  }

  removeFromCart(productId: number): void {
    this.cart = this.cart.filter(item => item.product.id !== productId);
  }

  removeFromFavorites(productId: number): void {
    this.favorites = this.favorites.filter(item => item.id !== productId);
  }

  get cartCount(): number {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  get subtotal(): number {
    return this.cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }
}
