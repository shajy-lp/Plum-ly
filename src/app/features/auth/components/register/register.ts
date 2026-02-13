import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { User } from '../../../../core/models/user.model';
import * as AuthActions from '../../../../store/auth.actions';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [CommonModule,FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})

export class RegisterComponent {
  private store = inject(Store);

  user: User = {
    id: 0,
    username: '',
    password: '',
    name: '',
    profilePic: '',
    bio: ''
  };

  register() {
    this.store.dispatch(AuthActions.register({ user: this.user }));
  }
}