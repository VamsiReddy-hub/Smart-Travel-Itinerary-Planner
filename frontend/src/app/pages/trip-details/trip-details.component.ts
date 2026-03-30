import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TripService, Trip, DayItinerary, Expense, Activity } from '../../services/trip.service';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DragDropModule, moveItemInArray, CdkDropList, CdkDrag } from '@angular/cdk/drag-drop';
import { ActivityDialogComponent } from '../../components/activity-dialog/activity-dialog.component';
import { ExpenseDialogComponent } from '../../components/expense-dialog/expense-dialog.component';
import * as L from 'leaflet';

@Component({
  selector: 'app-trip-details',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatDividerModule,
    MatDialogModule,
    MatSnackBarModule,
    MatChipsModule,
    MatTooltipModule,
    DragDropModule,
    CdkDropList,
    CdkDrag
  ],
  templateUrl: './trip-details.component.html',
  styleUrl: './trip-details.component.scss'
})
export class TripDetailsComponent implements OnInit, AfterViewInit, OnDestroy {
  tripId: string | null = null;
  trip: Trip | null = null;
  itineraries: DayItinerary[] = [];
  expenses: Expense[] = [];
  isLoading = true;
  isItineraryLoading = false;
  isExpenseLoading = false;

  private map: L.Map | null = null;

  categoryColors: Record<string, string> = {
    Food: '#f97316',
    Travel: '#3b82f6',
    Stay: '#8b5cf6',
    Activities: '#10b981',
    Misc: '#6b7280'
  };

  categoryIcons: Record<string, string> = {
    Food: '🍔',
    Travel: '✈️',
    Stay: '🏨',
    Activities: '🎡',
    Misc: '📦'
  };

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private tripService: TripService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.tripId = this.route.snapshot.paramMap.get('id');
    if (this.tripId) {
      this.loadTripData();
    } else {
      this.router.navigate(['/dashboard']);
    }
  }

  ngAfterViewInit() {
    // Map will be initialized after trip data is loaded and tab is visible
  }

  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }

  loadTripData() {
    this.tripService.getTrip(this.tripId!).subscribe({
      next: (trip) => {
        this.trip = trip;
        this.loadItineraries();
        this.loadExpenses();
        // Give time for UI to render then init map
        setTimeout(() => this.initMap(), 500);
      },
      error: () => this.router.navigate(['/dashboard'])
    });
  }

  private async initMap() {
    if (!this.trip || this.map) return;

    // Use free Nominatim API for geocoding the destination
    const query = encodeURIComponent(this.trip.destination);
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=1`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      let lat = 0;
      let lon = 0;

      if (data && data.length > 0) {
        lat = parseFloat(data[0].lat);
        lon = parseFloat(data[0].lon);
      } else {
        // Default to London if not found
        lat = 51.505;
        lon = -0.09;
      }

      const mapContainer = document.getElementById('map');
      if (!mapContainer) return;

      this.map = L.map('map').setView([lat, lon], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(this.map);

      // Custom icon cleanup (important for Leaflet in Angular/Webpack)
      const iconDefault = L.icon({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        tooltipAnchor: [16, -28],
        shadowSize: [41, 41]
      });
      L.Marker.prototype.options.icon = iconDefault;

      L.marker([lat, lon])
        .addTo(this.map)
        .bindPopup(`<b>${this.trip.title}</b><br>${this.trip.destination}`)
        .openPopup();

    } catch (error) {
      console.error('Error initializing map:', error);
    }
  }

  loadItineraries() {
    this.isItineraryLoading = true;
    this.tripService.getItineraries(this.tripId!).subscribe({
      next: (data) => {
        this.itineraries = data;
        this.isItineraryLoading = false;
        this.isLoading = false;
      },
      error: () => { this.isItineraryLoading = false; this.isLoading = false; }
    });
  }

  loadExpenses() {
    this.isExpenseLoading = true;
    this.tripService.getExpenses(this.tripId!).subscribe({
      next: (data) => {
        this.expenses = data;
        this.isExpenseLoading = false;
      },
      error: () => { this.isExpenseLoading = false; }
    });
  }

  openAddActivity(dayNumber: number, date: string) {
    const ref = this.dialog.open(ActivityDialogComponent, {
      width: '480px',
      maxWidth: '95vw'
    });

    ref.afterClosed().subscribe((activity: Activity | null) => {
      if (!activity) return;
      this.tripService.addActivity(this.tripId!, dayNumber, date, activity).subscribe({
        next: () => {
          this.loadItineraries();
          this.snackBar.open('Activity added! ✅', '', { duration: 2500, panelClass: ['success-snack'] });
        },
        error: () => this.snackBar.open('Failed to add activity.', 'Dismiss', { duration: 3000 })
      });
    });
  }

  openAddDay() {
    if (!this.trip) return;
    const dayNumber = this.itineraries.length + 1;
    const startDate = new Date(this.trip.startDate);
    startDate.setDate(startDate.getDate() + dayNumber - 1);

    this.tripService.addActivity(this.tripId!, dayNumber, startDate.toISOString(), {
      title: 'Day ' + dayNumber + ' starts here!',
      timeSlot: 'Morning',
      location: this.trip.destination
    }).subscribe({
      next: () => {
        this.loadItineraries();
        this.snackBar.open('Day ' + dayNumber + ' added!', '', { duration: 2500 });
      }
    });
  }

  openAddExpense() {
    const ref = this.dialog.open(ExpenseDialogComponent, {
      width: '440px',
      maxWidth: '95vw'
    });

    ref.afterClosed().subscribe((expense) => {
      if (!expense) return;
      this.tripService.addExpense(this.tripId!, expense).subscribe({
        next: () => {
          this.loadExpenses();
          this.snackBar.open('Expense saved! 💰', '', { duration: 2500, panelClass: ['success-snack'] });
        },
        error: () => this.snackBar.open('Failed to save expense.', 'Dismiss', { duration: 3000 })
      });
    });
  }

  deleteExpense(id: string | undefined) {
    if (!id) return;
    this.tripService.deleteExpense(id).subscribe({
      next: () => {
        this.loadExpenses();
        this.snackBar.open('Expense removed.', '', { duration: 2000 });
      }
    });
  }

  drop(event: any, dayIndex: number) {
    if (event.previousContainer === event.container) {
      moveItemInArray(this.itineraries[dayIndex].activities, event.previousIndex, event.currentIndex);
      const day = this.itineraries[dayIndex];
      this.tripService.updateItinerary(this.tripId!, day._id!, day).subscribe();
    }
  }

  get totalExpenses(): number {
    return this.expenses.reduce((sum, e) => sum + e.amount, 0);
  }

  getExpensesByCategory(): { category: string; total: number; count: number }[] {
    const map: Record<string, { total: number; count: number }> = {};
    this.expenses.forEach(e => {
      if (!map[e.category]) map[e.category] = { total: 0, count: 0 };
      map[e.category].total += e.amount;
      map[e.category].count += 1;
    });
    return Object.entries(map).map(([category, data]) => ({ category, ...data }));
  }

  getCategoryPercent(total: number): number {
    if (this.totalExpenses === 0) return 0;
    return Math.round((total / this.totalExpenses) * 100);
  }

  getTripDuration(): number {
    if (!this.trip) return 0;
    const start = new Date(this.trip.startDate);
    const end = new Date(this.trip.endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }
}

