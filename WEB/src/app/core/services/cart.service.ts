import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  constructor(private storage: StorageService) {
    const items = this.storage.getItem<CartItem[]>('cart_items') || [];
    this.cartItemsSubject.next(items);
  }

  getCartItems(): Observable<CartItem[]> {
    return this.cartItems$;
  }

  addToCart(item: CartItem): Observable<boolean> {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find(i => i.eventId === item.eventId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      item.id = Date.now().toString();
      currentItems.push(item);
    }

    this.storage.setItem('cart_items', currentItems);
    this.cartItemsSubject.next(currentItems);
    return of(true);
  }

  removeFromCart(itemId: string): Observable<boolean> {
    const currentItems = this.cartItemsSubject.value;
    const filteredItems = currentItems.filter(item => item.id !== itemId);

    this.storage.setItem('cart_items', filteredItems);
    this.cartItemsSubject.next(filteredItems);
    return of(true);
  }

  clearCart(): Observable<boolean> {
    this.storage.removeItem('cart_items');
    this.cartItemsSubject.next([]);
    return of(true);
  }

  getTotalPrice(): number {
    return this.cartItemsSubject.value.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
  }

  getItemCount(): number {
    return this.cartItemsSubject.value.reduce(
      (count, item) => count + item.quantity,
      0
    );
  }
}