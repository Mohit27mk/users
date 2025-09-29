import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { UsersRoutingModule } from './users-routing.module';
import { UsersComponent } from './users.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { UserTableComponent } from './components/user-table/user-table.component';
import { UserRowComponent } from './components/user-row/user-row.component';


@NgModule({
  declarations: [
    UsersComponent,
    SearchBarComponent,
    UserTableComponent,
    UserRowComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    UsersRoutingModule
  ]
})
export class UsersModule { }
