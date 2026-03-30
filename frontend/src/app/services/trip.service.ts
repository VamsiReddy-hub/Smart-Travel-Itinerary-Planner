import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Trip {
  _id?: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  coverImage?: string;
}

export interface Activity {
  _id?: string;
  title: string;
  timeSlot: 'Morning' | 'Afternoon' | 'Evening' | 'Night';
  location?: string;
  notes?: string;
}

export interface DayItinerary {
  _id?: string;
  dayNumber: number;
  date: string;
  activities: Activity[];
}

export interface Expense {
  _id?: string;
  category: 'Food' | 'Travel' | 'Stay' | 'Activities' | 'Misc';
  amount: number;
  currency: string;
  date: string;
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private apiUrl = environment.apiUrl + '/trips';

  // State
  trips = signal<Trip[]>([]);
  activeTrip = signal<Trip | null>(null);

  constructor(private http: HttpClient) { }

  // Trips
  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl).pipe(
      tap(trips => this.trips.set(trips))
    );
  }

  getTrip(id: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiUrl}/${id}`).pipe(
      tap(trip => this.activeTrip.set(trip))
    );
  }

  createTrip(tripData: Partial<Trip>): Observable<Trip> {
    return this.http.post<Trip>(this.apiUrl, tripData);
  }

  deleteTrip(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Itineraries
  getItineraries(tripId: string): Observable<DayItinerary[]> {
    return this.http.get<DayItinerary[]>(`${this.apiUrl}/${tripId}/itinerary`);
  }

  updateItinerary(tripId: string, dayId: string, data: Partial<DayItinerary>): Observable<DayItinerary> {
    return this.http.put<DayItinerary>(`${this.apiUrl}/${tripId}/itinerary/${dayId}`, data);
  }

  addActivity(tripId: string, dayNumber: number, date: string, activity: Activity): Observable<DayItinerary> {
    // If itinerary exists for the day it appends, else creates.
    return this.http.post<DayItinerary>(`${this.apiUrl}/${tripId}/itinerary`, {
      dayNumber, date, activities: [activity]
    });
  }

  // Expenses
  getExpenses(tripId: string): Observable<Expense[]> {
    return this.http.get<Expense[]>(`${this.apiUrl}/${tripId}/expenses`);
  }

  addExpense(tripId: string, expense: Partial<Expense>): Observable<Expense> {
    return this.http.post<Expense>(`${this.apiUrl}/${tripId}/expenses`, expense);
  }

  deleteExpense(expenseId: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/expenses/${expenseId}`);
  }
}
