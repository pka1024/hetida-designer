import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { combineLatest, Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { TransformationType } from 'src/app/enums/transformation-type';
import { TransformationActionService } from 'src/app/service/transformation/transformation-action.service';
import { PopoverService } from 'src/app/service/popover/popover.service';
import { AuthService } from '../../../auth/auth.service';
import { TransformationService } from '../../../service/transformation/transformation.service';
import { TransformationState } from '../../../store/transformation/transformation.state';
import { selectTransformationsByCategoryAndName } from '../../../store/transformation/transformation.selectors';
import { Transformation } from 'src/app/model/transformation';
import { KeyValue, NgClass, KeyValuePipe } from '@angular/common';
import { Utils } from '../../../utils/utils';
import {
  MatButtonToggleGroup,
  MatButtonToggle
} from '@angular/material/button-toggle';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatDivider } from '@angular/material/divider';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { NavigationCategoryComponent } from '../navigation-category/navigation-category.component';

@Component({
  selector: 'hd-navigation-container',
  templateUrl: './navigation-container.component.html',
  styleUrls: ['./navigation-container.component.scss'],
  imports: [
    ReactiveFormsModule,
    FormsModule,
    MatButtonToggleGroup,
    MatButtonToggle,
    NgClass,
    MatIcon,
    MatIconButton,
    MatSlideToggle,
    MatDivider,
    MatFormField,
    MatInput,
    NavigationCategoryComponent,
    KeyValuePipe
  ]
})
export class NavigationContainerComponent implements OnInit {
  constructor(
    private readonly transformationStore: Store<TransformationState>,
    private readonly transformationService: TransformationService,
    private readonly popoverService: PopoverService,
    private readonly transformationActionService: TransformationActionService,
    private readonly authService: AuthService
  ) {}

  readonly searchFilter = new FormControl('');
  readonly typeFilter = new FormControl(TransformationType.WORKFLOW);

  readonly showDeprecatedFilter = new FormControl(false);

  transformationsByCategory: { [category: string]: Transformation[] };

  getFilterState(type: string): boolean {
    return (this.typeFilter.value as string) === type;
  }

  get filterChanges(): Observable<TransformationType> {
    return this.typeFilter.valueChanges;
  }

  get searchFilterChanges(): Observable<string> {
    return this.searchFilter.valueChanges;
  }

  get deprecatedFilterChanges(): Observable<boolean> {
    return this.showDeprecatedFilter.valueChanges;
  }

  trackCategory(_index: number, category: any) {
    return category.key;
  }

  ngOnInit(): void {
    this.authService.isAuthenticated$().subscribe(() => {
      this.transformationService.fetchAllTransformations();
    });

    combineLatest([
      this.filterChanges,
      this.searchFilterChanges,
      this.deprecatedFilterChanges
    ])
      .pipe(
        switchMap(([transformationType, searchString, showDeprecated]) =>
          this.transformationStore.select(
            selectTransformationsByCategoryAndName(
              transformationType,
              searchString,
              showDeprecated
            )
          )
        )
      )
      .subscribe(filteredTransformations => {
        this.transformationsByCategory = filteredTransformations;
      });

    this.filterChanges.subscribe(() => this.popoverService.closePopover());
    this.typeFilter.updateValueAndValidity({ emitEvent: true });
    this.searchFilter.updateValueAndValidity({ emitEvent: true });
    this.showDeprecatedFilter.updateValueAndValidity({ emitEvent: true });
  }

  newWorkflow(): void {
    this.transformationActionService.newWorkflow();
  }

  newComponent(): void {
    this.transformationActionService.newComponent();
  }

  closePopover(): void {
    this.popoverService.closePopover();
  }

  sortByCategoryAlphabetically(
    categoryA: KeyValue<string, Transformation[]>,
    categoryB: KeyValue<string, Transformation[]>
  ): number {
    return Utils.string.compare(categoryA.key, categoryB.key);
  }
}
