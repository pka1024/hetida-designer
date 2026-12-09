import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions
} from '@angular/material/dialog';
import { Transformation } from 'src/app/model/transformation';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatButton } from '@angular/material/button';

export interface OperatorChangeRevisionDialogData {
  revisions: Transformation[];
}

@Component({
  selector: 'hd-operator-change-revision-dialog',
  templateUrl: './operator-change-revision-dialog.component.html',
  styleUrls: ['./operator-change-revision-dialog.component.scss'],
  imports: [
    MatDialogTitle,
    CdkScrollable,
    MatDialogContent,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatDialogActions,
    MatButton
  ]
})
export class OperatorChangeRevisionDialogComponent {
  public selectedRevision: Transformation | null = null;

  constructor(
    public dialogRef: MatDialogRef<OperatorChangeRevisionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: OperatorChangeRevisionDialogData
  ) {}

  _onCancel(): void {
    this.dialogRef.close();
  }

  _onOk(): void {
    if (this.selectedRevision === null) {
      this.dialogRef.close();
    } else {
      this.dialogRef.close(this.selectedRevision);
    }
  }
}
