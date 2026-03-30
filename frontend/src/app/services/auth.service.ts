import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap, catchError } from 'rxjs/operators';
import { throwError, Observable, BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  id: string;
  name: string;
  email: string;
  token?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl + '/auth';
  
  // State 
  private currentUserSubject = new BehaviorSubject<User | null>(this.getSavedUser());
  public currentUser$ = this.currentUserSubject.asObservable();
  
  // Using signals for modern Angular 18 state
  user = signal<User | null>(this.getSavedUser());
  isAuthenticated = computed(() => !!this.user());

  constructor(private http: HttpClient, private router: Router) { }

  private getSavedUser(): User | null {
    if (typeof localStorage === 'undefined') return null; // SSR check
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  register(userData: any): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, userData).pipe(
      tap((user) => this.setAuth(user)),
      catchError(this.handleError)
    );
  }

  login(userData: any): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, userData).pipe(
      tap((user) => this.setAuth(user)),
      catchError(this.handleError)
    );
  }

  logout() {
    localStorage.removeItem('user');
    this.user.set(null);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  private setAuth(user: User) {
    if (user && user.token) {
       localStorage.setItem('user', JSON.stringify(user));
       this.user.set(user);
       this.currentUserSubject.next(user);
    }
  }

  getToken(): string | null {
    return this.user()?.token || null;
  }

  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => error.error?.message || 'Server error');
  }
}
