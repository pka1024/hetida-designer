import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IOType } from 'hetida-flowchart';
import { MonacoEditorModule } from 'ngx-monaco-editor-v2';
import {
  JsonEditorComponent,
  JsonEditorModalData
} from './json-editor.component';

describe('JsonEditorComponent', () => {
  let component: JsonEditorComponent;
  let fixture: ComponentFixture<JsonEditorComponent>;

  const jsonEditorModalData: JsonEditorModalData = {
    value: '',
    actionOk: 'ok',
    actionCancel: 'cancel',
    dataType: IOType.SERIES,
    title: 'dad'
  };

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule, MonacoEditorModule.forRoot(), JsonEditorComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: jsonEditorModalData
        },
        { provide: MatDialogRef, useValue: {} }
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JsonEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
