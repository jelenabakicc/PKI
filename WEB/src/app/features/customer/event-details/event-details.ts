import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { CartService } from '../../../core/services/cart.service';
import { Event } from '../../../core/models/event.model';
import { CartItem } from '../../../core/models/cart-item.model';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-details.html',
  styleUrl: './event-details.scss'
})
export class EventDetailsComponent implements OnInit {
  event: Event | null = null;
  selectedDate: string = '';
  guestCount: number = 1;
  rating: number = 0;
  comment: string = '';
  showSuccess: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const eventId = this.route.snapshot.paramMap.get('id');
    if (eventId) {
      this.loadEvent(eventId);
    }
    // Initialize date with tomorrow's date
    this.selectedDate = this.getTomorrowDate();
  }

  loadEvent(eventId: string): void {
    this.eventService.getEventById(eventId).subscribe(event => {
      if (event) {
        this.event = event;
      } else {
        this.router.navigate(['/events']);
      }
    });
  }

  setRating(stars: number): void {
    this.rating = stars;
  }

  addToCart(): void {
    console.log('AddToCart called', {
      event: this.event,
      selectedDate: this.selectedDate,
      guestCount: this.guestCount
    });

    if (!this.event) {
      alert('Molimo izaberite događaj');
      return;
    }

    if (!this.selectedDate) {
      alert('Molimo izaberite datum');
      return;
    }

    if (this.guestCount < 1) {
      alert('Broj gostiju mora biti najmanje 1');
      return;
    }

    const cartItem: CartItem = {
      id: '',
      eventId: this.event.id,
      eventTitle: this.event.title,
      eventImageUrl: this.event.imageUrl,
      quantity: 1,
      price: this.event.price,
      date: this.selectedDate,
      guestCount: this.guestCount
    };

    this.cartService.addToCart(cartItem).subscribe({
      next: () => {
        this.showSuccess = true;
        setTimeout(() => {
          this.showSuccess = false;
          this.router.navigate(['/cart']);
        }, 2000);
      },
      error: (error) => {
        console.error('Error adding to cart:', error);
        alert('Greška pri dodavanju u korpu');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/events']);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  getTomorrowDate(): string {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }
}