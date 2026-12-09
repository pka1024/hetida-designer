import { Component, Inject } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions
} from '@angular/material/dialog';
import { Operator } from 'src/app/model/operator';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { ErrorVisualDirective } from '../../directives/error-visual.directive';
import { MatButton } from '@angular/material/button';

export interface RenameOperatorDialogData {
  operator: Operator;
}

@Component({
  selector: 'hd-rename-operator-dialog',
  templateUrl: './rename-operator-dialog.component.html',
  styleUrls: ['./rename-operator-dialog.component.scss'],
  imports: [
    MatDialogTitle,
    CdkScrollable,
    MatDialogContent,
    MatFormField,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    MatError,
    ErrorVisualDirective,
    MatDialogActions,
    MatButton
  ]
})
export class RenameOperatorDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<
      RenameOperatorDialogComponent,
      string | undefined
    >,
    @Inject(MAT_DIALOG_DATA) public data: RenameOperatorDialogData
  ) {}

  public name: FormControl = new FormControl(this.data.operator.name, [
    Validators.required,
    Validators.maxLength(60)
  ]);

  _onCancel(): void {
    this.dialogRef.close();
  }

  _onOk(): void {
    this.dialogRef.close(this.name.value);
  }
}
