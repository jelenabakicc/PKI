import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { NotificationService } from '../../../core/services/notification.service';
import { CartItem } from '../../../core/models/cart-item.model';
import { Notification } from '../../../core/models/notification.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice: number = 0;
  showConfirmation: boolean = false;

  constructor(
    private cartService: CartService,
    private notificationService: NotificationService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCartItems();
  }

  loadCartItems(): void {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  calculateTotal(): void {
    this.totalPrice = this.cartService.getTotalPrice();
  }

  removeItem(itemId: string): void {
    this.cartService.removeFromCart(itemId).subscribe(() => {
      this.loadCartItems();
    });
  }

  confirmBookings(): void {
    if (this.cartItems.length === 0) {
      return;
    }

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.router.navigate(['/auth/login']);
      return;
    }

    // Create notification for each booking
    this.cartItems.forEach(item => {
      const notification: Notification = {
        id: '',
        username: currentUser.username,
        message: `Vaša rezervacija za ${item.eventTitle} je poslata na odobravanje`,
        type: 'accepted',
        isRead: false,
        date: new Date().toISOString()
      };
      this.notificationService.addNotification(notification);
    });

    // Clear cart
    this.cartService.clearCart().subscribe(() => {
      this.showConfirmation = true;
      setTimeout(() => {
        this.router.navigate(['/notifications']);
      }, 2000);
    });
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  goToEvents(): void {
    this.router.navigate(['/events']);
  }
}