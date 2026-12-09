import { Component, Inject } from '@angular/core';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions
} from '@angular/material/dialog';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatCheckbox } from '@angular/material/checkbox';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { LowerCasePipe } from '@angular/common';

export interface CheckboxOption {
  label: string;
  checked: boolean;
  key: string; // Unique identifier for each checkbox
}

export interface ConfirmDialogData {
  title: string;
  actionCancel: string;
  actionOk: string;
  content: string;
  checkboxes?: CheckboxOption[]; // Optional array of checkboxes
}

export interface ConfirmDialogResult {
  confirmed: boolean;
  checkboxValues?: { [key: string]: boolean }; // Checkbox states by key
}
@Component({
  selector: 'hd-confirm-dialog-modal',
  templateUrl: 'confirm-dialog.component.html',
  imports: [
    MatDialogTitle,
    MatIconButton,
    MatIcon,
    CdkScrollable,
    MatDialogContent,
    MatCheckbox,
    ReactiveFormsModule,
    FormsModule,
    MatDialogActions,
    MatButton,
    LowerCasePipe
  ]
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {}

  _onCancel(): void {
    this.dialogRef.close({ confirmed: false });
  }

  _onOk(): void {
    const result: ConfirmDialogResult = {
      confirmed: true
    };

    // If checkboxes exist, collect their values
    if (this.data.checkboxes && this.data.checkboxes.length > 0) {
      result.checkboxValues = {};
      this.data.checkboxes.forEach(checkbox => {
        result.checkboxValues[checkbox.key] = checkbox.checked;
      });
    }

    this.dialogRef.close(result);
  }
}
