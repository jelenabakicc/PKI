import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Notification } from '../models/notification.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  constructor(private storage: StorageService) {
    const notifications = this.storage.getItem<Notification[]>('notifications') || [];
    this.notificationsSubject.next(notifications);
  }

  getNotifications(): Observable<Notification[]> {
    return this.notifications$;
  }

  getUnreadCount(): Observable<number> {
    const notifications = this.notificationsSubject.value;
    const unreadCount = notifications.filter(n => !n.isRead).length;
    return of(unreadCount);
  }

  addNotification(notification: Notification): Observable<Notification> {
    const notifications = this.notificationsSubject.value;
    notification.id = Date.now().toString();
    notification.date = new Date().toISOString();
    notifications.push(notification);

    this.storage.setItem('notifications', notifications);
    this.notificationsSubject.next(notifications);
    return of(notification);
  }

  markAsRead(notificationId: string): Observable<boolean> {
    const notifications = this.notificationsSubject.value;
    const notification = notifications.find(n => n.id === notificationId);

    if (notification) {
      notification.isRead = true;
      this.storage.setItem('notifications', notifications);
      this.notificationsSubject.next(notifications);
      return of(true);
    }

    return of(false);
  }

  markAllAsRead(): Observable<boolean> {
    const notifications = this.notificationsSubject.value;
    notifications.forEach(n => n.isRead = true);

    this.storage.setItem('notifications', notifications);
    this.notificationsSubject.next(notifications);
    return of(true);
  }

  clearNotifications(): Observable<boolean> {
    this.storage.removeItem('notifications');
    this.notificationsSubject.next([]);
    return of(true);
  }
}