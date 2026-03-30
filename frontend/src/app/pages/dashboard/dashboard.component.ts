import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripService, Trip } from '../../services/trip.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CreateTripDialogComponent } from '../../components/create-trip-dialog/create-trip-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  trips: Trip[] = [];
  isLoading = true;

  constructor(
    private tripService: TripService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadTrips();
  }

  loadTrips() {
    this.isLoading = true;
    this.tripService.getTrips().subscribe({
      next: (trips) => {
        this.trips = trips;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.snackBar.open('Failed to load trips.', 'Dismiss', { duration: 3000 });
      }
    });
  }

  openTrip(id: string | undefined) {
    if (id) this.router.navigate(['/trip', id]);
  }

  deleteTrip(e: Event, id: string | undefined) {
    e.stopPropagation();
    if (!id) return;
    const dialogRef = this.dialog.open(ConfirmDeleteDialogContent, {
      width: '360px',
      data: { message: 'Delete this trip and all its itineraries and expenses?' }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.tripService.deleteTrip(id).subscribe({
          next: () => {
            this.loadTrips();
            this.snackBar.open('Trip deleted.', 'OK', { duration: 3000 });
          },
          error: () => this.snackBar.open('Failed to delete trip.', 'Dismiss', { duration: 3000 })
        });
      }
    });
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(CreateTripDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      disableClose: false
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.tripService.createTrip(result).subscribe({
          next: () => {
            this.loadTrips();
            this.snackBar.open('Trip created! 🎉', 'View', {
              duration: 4000,
              panelClass: ['success-snack']
            });
          },
          error: () => this.snackBar.open('Failed to create trip.', 'Dismiss', { duration: 3000 })
        });
      }
    });
  }

  getDuration(startDate: string, endDate: string): number {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }
}

// Inline Confirm Delete Dialog
import { ChangeDetectionStrategy, Component as Comp, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Comp({
  selector: 'app-confirm-delete',
  standalone: true,
  imports: [MatButtonModule, MatDialogModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="padding:1.5rem">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem">
        <mat-icon style="color:#ef4444;font-size:28px;width:28px;height:28px">warning</mat-icon>
        <h3 style="margin:0;font-weight:700">Confirm Delete</h3>
      </div>
      <p style="color:#64748b;margin:0 0 1.5rem">{{data.message}}</p>
      <div style="display:flex;justify-content:flex-end;gap:0.5rem">
        <button mat-button (click)="close(false)" id="cancel-delete-btn">Cancel</button>
        <button mat-raised-button color="warn" (click)="close(true)" id="confirm-delete-btn">Delete</button>
      </div>
    </div>
  `
})
export class ConfirmDeleteDialogContent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDeleteDialogContent>,
    @Inject(MAT_DIALOG_DATA) public data: { message: string }
  ) {}
  close(confirmed: boolean) { this.dialogRef.close(confirmed); }
}
