import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-expense-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-container">
      <div class="dialog-header">
        <mat-icon class="header-icon">receipt_long</mat-icon>
        <h2 mat-dialog-title>Add Expense</h2>
        <button mat-icon-button (click)="onCancel()" class="close-btn"><mat-icon>close</mat-icon></button>
      </div>
      <mat-dialog-content>
        <form [formGroup]="form">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Category</mat-label>
            <mat-select formControlName="category" id="expense-category">
              <mat-option value="Food">🍔 Food</mat-option>
              <mat-option value="Travel">✈️ Travel</mat-option>
              <mat-option value="Stay">🏨 Stay</mat-option>
              <mat-option value="Activities">🎡 Activities</mat-option>
              <mat-option value="Misc">📦 Misc</mat-option>
            </mat-select>
          </mat-form-field>

          <div class="amount-row">
            <mat-form-field appearance="outline" class="flex-3">
              <mat-label>Amount</mat-label>
              <input matInput type="number" formControlName="amount" placeholder="0.00" id="expense-amount">
              <mat-icon matSuffix>currency_rupee</mat-icon>
              <mat-error>Valid amount required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="flex-1">
              <mat-label>Currency</mat-label>
              <mat-select formControlName="currency" id="expense-currency">
                <mat-option value="USD">USD</mat-option>
                <mat-option value="EUR">EUR</mat-option>
                <mat-option value="GBP">GBP</mat-option>
                <mat-option value="INR">INR</mat-option>
                <mat-option value="JPY">JPY</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Date</mat-label>
            <input matInput [matDatepicker]="picker" formControlName="date" id="expense-date">
            <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Notes (optional)</mat-label>
            <input matInput formControlName="notes" placeholder="e.g. Lunch at Le Café" id="expense-notes">
          </mat-form-field>
        </form>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()" id="cancel-expense-btn">Cancel</button>
        <button mat-raised-button color="accent" (click)="onSubmit()" [disabled]="form.invalid" id="save-expense-btn">
          <mat-icon>save</mat-icon> Save Expense
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container { width: 100%; }
    .dialog-header { display: flex; align-items: center; gap: 0.75rem; padding: 1.5rem 1.5rem 0; position: relative; }
    .header-icon { color: #e91e63; font-size: 28px; width: 28px; height: 28px; }
    h2 { margin: 0; font-size: 1.5rem; font-weight: 700; color: #1e293b; flex: 1; }
    .close-btn { position: absolute; right: 0.5rem; top: 0.5rem; color: #94a3b8; }
    mat-dialog-content { padding: 1.5rem !important; }
    .full-width { width: 100%; margin-bottom: 0.5rem; }
    .amount-row { display: flex; gap: 1rem; width: 100%; }
    .flex-3 { flex: 3; }
    .flex-1 { flex: 1; }
    mat-dialog-actions { padding: 1rem 1.5rem 1.5rem !important; }
  `]
})
export class ExpenseDialogComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private dialogRef: MatDialogRef<ExpenseDialogComponent>) {
    this.form = this.fb.group({
      category: ['Food', Validators.required],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      currency: ['INR', Validators.required],
      date: [new Date(), Validators.required],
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
