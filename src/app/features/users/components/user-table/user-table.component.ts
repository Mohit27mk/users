import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { User } from '../../users/users.service';

@Component({
  selector: 'app-user-table',
  templateUrl: './user-table.component.html',
  styleUrls: ['./user-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserTableComponent {
  @Input() users: User[] = [];

  trackById(index: number, user: User): number { return user.id; }
}


