import { Component } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { MonacoEditorModule } from 'ngx-monaco-editor-v2';
import { BasicTestModule } from 'src/app/basic-test.module';
import { TabItemType } from 'src/app/model/tab-item';
import { ComponentEditorComponent } from '../component-editor/component-editor.component';
import { HomeTabComponent } from '../home-tab/home-tab.component';
import { ToolbarComponent } from '../toolbar/toolbar.component';
import { WorkflowEditorComponent } from '../workflow-editor/workflow-editor.component';
import {
  ContentViewComponent,
  selectContentViewStoreState
} from './content-view.component';
import { RouterModule } from '@angular/router';
import {
  provideHttpClient,
  withInterceptorsFromDi
} from '@angular/common/http';

@Component({
  selector: 'hd-home-tab',
  template: ''
})
class HomeStubComponent {}

describe('ContentViewComponent', () => {
  let component: ContentViewComponent;
  let fixture: ComponentFixture<ContentViewComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        BasicTestModule,
        FormsModule,
        MonacoEditorModule.forRoot(),
        RouterModule.forRoot([]),
        ContentViewComponent,
        ToolbarComponent,
        ComponentEditorComponent,
        WorkflowEditorComponent
      ],
      providers: [
        provideMockStore(),
        provideHttpClient(withInterceptorsFromDi())
      ]
    })
      // The standalone component imports the real HomeTabComponent, swap in the stub.
      .overrideComponent(ContentViewComponent, {
        remove: { imports: [HomeTabComponent] },
        add: { imports: [HomeStubComponent] }
      })
      .compileComponents();
  }));

  beforeEach(() => {
    const mockStore = TestBed.inject(MockStore);
    mockStore.overrideSelector(selectContentViewStoreState, {
      orderedTabItemsWithTransformation: [],
      activeTabItem: {
        transformationId: 'mockTransformationId',
        id: 'mockId',
        tabItemType: TabItemType.TRANSFORMATION
      }
    });
    fixture = TestBed.createComponent(ContentViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
