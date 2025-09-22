import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Event } from '../models/event.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private mockEvents: Event[] = [
    {
      id: '1',
      title: 'Prvi rođendan',
      description: 'Proslava prvog rođendana vašeg mališana',
      imageUrl: 'assets/images/birthday.jpg',
      guestCount: 0,
      price: 15000,
      date: '',
      location: 'Beograd'
    },
    {
      id: '2',
      title: 'Punoletstvo',
      description: 'Nezaboravna proslava 18. rođendana',
      imageUrl: 'assets/images/birthday18.jpg',
      guestCount: 0,
      price: 25000,
      date: '',
      location: 'Beograd'
    },
    {
      id: '3',
      title: 'Venčanje',
      description: 'Vaš najsrećniji dan učinićemo nezaboravnim',
      imageUrl: 'assets/images/wedding.jpg',
      guestCount: 0,
      price: 50000,
      date: '',
      location: 'Beograd'
    },
    {
      id: '4',
      title: 'Krštenje',
      description: 'Svečana proslava krštenja',
      imageUrl: 'assets/images/event.jpg',
      guestCount: 0,
      price: 12000,
      date: '',
      location: 'Beograd'
    },
    {
      id: '5',
      title: 'Rođendan',
      description: 'Proslava rođendana za sve uzraste',
      imageUrl: 'assets/images/birthday.jpg',
      guestCount: 0,
      price: 18000,
      date: '',
      location: 'Beograd'
    },
    {
      id: '6',
      title: 'Godišnjica',
      description: 'Proslava godišnjica braka',
      imageUrl: 'assets/images/event.jpg',
      guestCount: 0,
      price: 22000,
      date: '',
      location: 'Beograd'
    }
  ];

  constructor(private storage: StorageService) {
    // Initialize events in storage if not exists
    if (!this.storage.getItem('events')) {
      this.storage.setItem('events', this.mockEvents);
    }
  }

  getAllEvents(): Observable<Event[]> {
    const events = this.storage.getItem<Event[]>('events') || this.mockEvents;
    return of(events);
  }

  getEventById(id: string): Observable<Event | undefined> {
    const events = this.storage.getItem<Event[]>('events') || this.mockEvents;
    return of(events.find(event => event.id === id));
  }

  addEvent(event: Event): Observable<Event> {
    const events = this.storage.getItem<Event[]>('events') || [];
    event.id = Date.now().toString();
    events.push(event);
    this.storage.setItem('events', events);
    return of(event);
  }

  updateEvent(updatedEvent: Event): Observable<Event> {
    const events = this.storage.getItem<Event[]>('events') || [];
    const index = events.findIndex(e => e.id === updatedEvent.id);

    if (index !== -1) {
      events[index] = updatedEvent;
      this.storage.setItem('events', events);
    }

    return of(updatedEvent);
  }
}