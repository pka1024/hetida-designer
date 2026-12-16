import { Component, EventEmitter } from '@angular/core';
import {
  provideHttpClient,
  withInterceptorsFromDi
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TreeNodeComponent } from './tree-node.component';
import { MATERIAL_ANIMATIONS } from '@angular/material/core';

@Component({
  selector: 'hd-test-host-component',
  template: `
    <hd-tree-node
      [nodeSourceType]="nodeSourceType"
      [adapterUrl]="adapterUrl"
    ></hd-tree-node>
  `,
  imports: [TreeNodeComponent]
})
class TestHostComponent {
  nodeSourceType = 'SOURCE';
  adapterUrl = 'https://dummy.de';

  nodeClick = new EventEmitter();
}

describe('TreeNodeComponent', () => {
  let component: TestHostComponent;
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        FormsModule,
        ReactiveFormsModule,
        TreeNodeComponent,
        TestHostComponent
      ],
      providers: [
        {
          provide: MATERIAL_ANIMATIONS,
          useValue: { animationsDisabled: true }
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting()
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
