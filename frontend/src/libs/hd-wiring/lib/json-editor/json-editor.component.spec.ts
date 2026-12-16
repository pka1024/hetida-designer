import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IOType } from 'hetida-flowchart';
import { EditorComponent, MonacoEditorModule } from 'ngx-monaco-editor-v2';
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

  beforeEach(async () => {
    // Monaco is not part of the test assets, so prevent the editor from loading it.
    // The editor is created asynchronously, wait for it so the spy is still active.
    const editorCreated = new Promise<void>(resolve => {
      spyOn(EditorComponent.prototype, 'ngAfterViewInit').and.callFake(() =>
        resolve()
      );
    });
    fixture = TestBed.createComponent(JsonEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await editorCreated;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
