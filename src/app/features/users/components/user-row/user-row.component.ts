import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { User } from '../../users/users.service';

@Component({
  selector: 'tr[app-user-row]',
  templateUrl: './user-row.component.html',
  styleUrls: ['./user-row.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserRowComponent {
  @Input() user!: User;
}


