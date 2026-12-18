import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { email, form, FormField, maxLength, minLength, required } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatButtonToggleChange, MatButtonToggleModule } from '@angular/material/button-toggle';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDivider } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule, SortDirection } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatIcon } from '@angular/material/icon';
import { HttpParams, httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { WaitSpinner } from '../../shared/components/wait-spinner/wait-spinner';
import { IdentityService } from '../../identity/identity-service';
import { AdminService } from '../admin-service';

@Component({
  imports: [MatSidenavContainer, MatSidenav, MatSidenavContent, MatFormFieldModule, MatInput,
    FormField, MatDatepickerModule, MatDivider, MatRadioGroup, MatRadioButton, MatButtonToggleModule,
    MatButton, MatTableModule, MatSortModule, MatPaginator, MatIcon, WaitSpinner, DatePipe,

  ],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
  providers: [provideNativeDateAdapter()],
})
export class UserList {
  readonly identityService = inject(IdentityService);
  readonly adminService = inject(AdminService);

  readonly displayColumns = signal<string[]>([
    "UserName", "Id", "Email", "Confirmed", "CreatedAt"
  ]);
  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);
  readonly sortActive = signal('CreatedAt');
  readonly sortDirection = signal<SortDirection>('desc');
  readonly pageIndex = signal(0);
  readonly displayWaitSpinner = signal(false);
  expandedUserId: string | null = null;

  readonly filterSignal = signal<Filter_FormModel>({
    username: '',
    email: '',
    createdAtStart: null,
    createdAtEnd: null,
    emailConfirmed: null,
  });
  readonly filterForm = form(this.filterSignal, (schemaPath) => {
    //required(schemaPath.username, { message: 'Username is required!' });
    //minLength(schemaPath.username, 3, { message: "Username must be at least 3 characters!" });
    maxLength(schemaPath.username, 128, { message: "Username cannot be more than 128 characters!" });

    //required(schemaPath.email, { message: 'Email is required!' });
    //minLength(schemaPath.email, 3, { message: "Email must be at least 3 characters!" });
    maxLength(schemaPath.email, 128, { message: "Email cannot be more than 128 characters!" });
    //email(schemaPath.email, { message: "Email format is not correct!" });
  });
  readonly filterHttpParams = signal<HttpParams | null>(null);

  readonly dataResource = httpResource<{ items: UserListModel[], length: number }>(() =>
    this.identityService.myIdentityInfo.value()?.roles.includes("Admin") ?
      {
        url: this.adminService.GetUserList_Url,
        params: {
          'pageIndex': this.pageIndex(),
          'sortActive': this.sortActive(),
          'sortDirection': this.sortDirection(),
          ...this.filterHttpParams(),
        },
      } :
      undefined);
  readonly dataSource = computed(() => this.dataResource.value()?.items ?? []);

  constructor() { }

  changeColumns(e: MatButtonToggleChange) {
    this.displayColumns.set(e.value);
  }
  handleSort() {
    this.paginator().pageIndex = 0;
    this.pageIndex.set(0);
    this.sortActive.set(this.sort().active);
    this.sortDirection.set(this.sort().direction);
  }
  handlePage() {
    this.pageIndex.set(this.paginator().pageIndex);
  }
  isExpanded(userModel: UserListModel) {
    return this.expandedUserId === userModel.id;
  }
  toggleExpansion(userModel: UserListModel) {
    this.expandedUserId = this.isExpanded(userModel) ? null : userModel.id;
  }
  handleFilter() {
    let httpParams = new HttpParams();

    if (this.filterForm.username().valid() && this.filterForm.username().value()) {
      httpParams = httpParams.set('username', this.filterForm.username().value());
    }
    if (this.filterForm.email().valid() && this.filterForm.email().value()) {
      httpParams = httpParams.set('email', this.filterForm.email().value());
    }
    if (this.filterForm.emailConfirmed().valid() && this.filterForm.emailConfirmed().value() !== null) {
      httpParams = httpParams.set('confirmedEmail', this.filterForm.emailConfirmed().value()!);
    }
    if (this.filterForm.createdAtStart().valid() && this.filterForm.createdAtStart().value()) {
      httpParams = httpParams.set('createdAtStart', this.filterForm.createdAtStart().value()!.toUTCString());
    }
    if (this.filterForm.createdAtEnd().valid() && this.filterForm.createdAtEnd().value()) {
      httpParams = httpParams.set('createdAtEnd', this.filterForm.createdAtEnd().value()!.toUTCString());
    }

    this.filterHttpParams.set(httpParams);
  }

}

interface Filter_FormModel {
  username: string;
  email: string;
  createdAtStart: Date | null;
  createdAtEnd: Date | null;
  emailConfirmed: boolean | null;
}

interface UserListModel {
  id: string;
  userName: string;
  email: string;
  emailConfirmed: boolean;
  createdAt: Date;
}
