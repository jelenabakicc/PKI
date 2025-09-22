import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { User } from '../models/user.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private storage: StorageService) {
    const user = this.storage.getItem<User>('current_user');
    this.currentUserSubject.next(user);
  }

  login(username: string, password: string, isOrganizer: boolean = false): Observable<User> {
    const users = this.storage.getItem<User[]>('all_users') || [];
    const user = users.find(u =>
      u.username === username &&
      u.password === password &&
      u.isOrganizer === isOrganizer
    );

    if (user) {
      this.storage.setItem('current_user', user);
      this.storage.setItem('is_logged_in', true);
      this.currentUserSubject.next(user);
      return of(user);
    }

    return throwError(() => new Error('Invalid credentials'));
  }

  register(user: User): Observable<User> {
    const users = this.storage.getItem<User[]>('all_users') || [];

    if (users.find(u => u.username === user.username)) {
      return throwError(() => new Error('Username already exists'));
    }

    users.push(user);
    this.storage.setItem('all_users', users);
    return of(user);
  }

  logout(): void {
    this.storage.removeItem('current_user');
    this.storage.setItem('is_logged_in', false);
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.storage.getItem<boolean>('is_logged_in') || false;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  updateUser(updatedUser: User): Observable<User> {
    const users = this.storage.getItem<User[]>('all_users') || [];
    const index = users.findIndex(u => u.username === updatedUser.username);

    if (index !== -1) {
      users[index] = updatedUser;
      this.storage.setItem('all_users', users);
      this.storage.setItem('current_user', updatedUser);
      this.currentUserSubject.next(updatedUser);
      return of(updatedUser);
    }

    return throwError(() => new Error('User not found'));
  }
}