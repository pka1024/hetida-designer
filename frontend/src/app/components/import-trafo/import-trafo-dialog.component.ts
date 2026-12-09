import { Component } from '@angular/core';
import {
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions
} from '@angular/material/dialog';
import { TransformationService } from '../../service/transformation/transformation.service';
import { TextResultDialogService } from '../../service/text-result-service/text-result-dialog.service';
import { NotificationService } from '../../service/notifications/notification.service';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatCheckbox } from '@angular/material/checkbox';

@Component({
  selector: 'app-import-dialog',
  templateUrl: './import-trafo-dialog.component.html',
  styleUrls: ['./import-trafo-dialog.component.scss'],
  imports: [
    MatDialogTitle,
    MatIconButton,
    MatIcon,
    CdkScrollable,
    MatDialogContent,
    MatFormField,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    FormsModule,
    MatCheckbox,
    MatDialogActions,
    MatButton
  ]
})
export class ImportDialogComponent {
  importText = '';
  updateCode = false;
  expandCode = false;
  overwriteReleased = false;
  message = '';

  constructor(
    private readonly dialogRef: MatDialogRef<ImportDialogComponent>,
    private readonly transformationService: TransformationService,
    private readonly resultDialogService: TextResultDialogService,
    private readonly notificationService: NotificationService
  ) {}

  importTrafos(): void {
    if (!this.importText.trim()) {
      return;
    }

    this.transformationService
      .importTrafoRevFromString(
        this.importText.trim(),
        this.updateCode,
        this.expandCode,
        this.overwriteReleased
      )
      .subscribe({
        next: response => {
          // Handle successful import
          const resp_str = JSON.stringify(response);
          this.transformationService.fetchAllTransformations();
          this.message = resp_str;
          this.resultDialogService.openDialog(
            'Import Trafo Report',
            this.message
          );
        },
        error: error => {
          // Handle error
          this.notificationService.warn(`Trafo Import failed: ${error}`);
        }
      });
  }

  _closeDialog(): void {
    this.dialogRef.close();
  }

  _onCancel(): void {
    this.dialogRef.close(false);
  }
}
