import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-activity-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-container">
      <div class="dialog-header">
        <mat-icon class="header-icon">event_note</mat-icon>
        <h2 mat-dialog-title>Add Activity</h2>
        <button mat-icon-button (click)="onCancel()" class="close-btn"><mat-icon>close</mat-icon></button>
      </div>
      <mat-dialog-content>
        <form [formGroup]="form">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Activity Title</mat-label>
            <input matInput formControlName="title" placeholder="e.g. Visit Eiffel Tower" id="activity-title">
            <mat-icon matSuffix>title</mat-icon>
            <mat-error>Title is required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Time Slot</mat-label>
            <mat-select formControlName="timeSlot" id="activity-timeslot">
              <mat-option value="Morning">🌅 Morning</mat-option>
              <mat-option value="Afternoon">☀️ Afternoon</mat-option>
              <mat-option value="Evening">🌇 Evening</mat-option>
              <mat-option value="Night">🌙 Night</mat-option>
            </mat-select>
            <mat-error>Time slot is required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Location (optional)</mat-label>
            <input matInput formControlName="location" placeholder="e.g. Champ de Mars, Paris" id="activity-location">
            <mat-icon matSuffix>place</mat-icon>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Notes (optional)</mat-label>
            <textarea matInput formControlName="notes" rows="3" placeholder="Any special notes..." id="activity-notes"></textarea>
          </mat-form-field>
        </form>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()" id="cancel-activity-btn">Cancel</button>
        <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="form.invalid" id="save-activity-btn">
          <mat-icon>add</mat-icon> Add Activity
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container { width: 100%; }
    .dialog-header { display: flex; align-items: center; gap: 0.75rem; padding: 1.5rem 1.5rem 0; position: relative; }
    .header-icon { color: #3f51b5; font-size: 28px; width: 28px; height: 28px; }
    h2 { margin: 0; font-size: 1.5rem; font-weight: 700; color: #1e293b; flex: 1; }
    .close-btn { position: absolute; right: 0.5rem; top: 0.5rem; color: #94a3b8; }
    mat-dialog-content { padding: 1.5rem !important; }
    .full-width { width: 100%; margin-bottom: 0.5rem; }
    mat-dialog-actions { padding: 1rem 1.5rem 1.5rem !important; }
  `]
})
export class ActivityDialogComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private dialogRef: MatDialogRef<ActivityDialogComponent>) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      timeSlot: ['Morning', Validators.required],
      location: [''],
      notes: ['']
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value);
  }

  onCancel() {
    this.dialogRef.close(null);
  }
}
