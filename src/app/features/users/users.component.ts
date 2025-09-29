import { Component, OnInit } from '@angular/core';
import { UsersService, User } from './users/users.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  filtered: User[] = [];
  query = '';
  loading = false;
  error: string | null = null;

  constructor(private readonly usersService: UsersService) {}

  ngOnInit(): void {
    this.loading = true;
    this.error = null;
    this.usersService.fetchUsers().subscribe({
      next: users => {
        this.users = users;
        this.filtered = users;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load users. Please try again later.';
        this.loading = false;
      }
    });
  }

  onSearch(query: string): void {
    this.query = query;
    const q = query.toLowerCase().trim();
    this.filtered = this.users.filter(u =>
      u.username.toLowerCase().includes(q) || u.name.toLowerCase().includes(q)
    );
  }
}
