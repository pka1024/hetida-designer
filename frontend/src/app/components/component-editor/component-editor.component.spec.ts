import {
  provideHttpClient,
  withInterceptorsFromDi
} from '@angular/common/http';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EditorComponent, MonacoEditorModule } from 'ngx-monaco-editor-v2';
import { appReducers } from 'src/app/store/app.reducers';
import { ComponentEditorComponent } from './component-editor.component';
import { TabItemService } from 'src/app/service/tab-item/tab-item.service';

describe('ComponentEditorComponent', () => {
  let component: ComponentEditorComponent;
  let fixture: ComponentFixture<ComponentEditorComponent>;

  const mockTabItemService = jasmine.createSpy();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        FormsModule,
        MonacoEditorModule.forRoot(),
        StoreModule.forRoot(appReducers),
        ComponentEditorComponent
      ],
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        {
          provide: TabItemService,
          useValue: mockTabItemService
        }
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    // Monaco is not part of the test assets, so prevent the editor from loading it.
    spyOn(EditorComponent.prototype, 'ngAfterViewInit');
    fixture = TestBed.createComponent(ComponentEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
