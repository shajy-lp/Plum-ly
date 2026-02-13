import { Component, ElementRef, HostListener, inject, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../../../store/auth.actions';
import { AuthService } from '../../auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../../../toast.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent implements OnInit {
  private store = inject(Store);
  constructor(public toast: ToastService) {

  }
  ngOnInit(): void {
    localStorage.removeItem('user');
    this.store.select('auth').subscribe(auth => {
      if (auth.error) {
        this.toast.show("Invalid username or password 😢");;
      }
      if (auth.user) {
        this.toast.show("Welcome to Plum-ly😊");;
      }
    });
  }
  username = '';
  password = '';
  isCovered = false;
  isSmiling = false;

  login() {
    this.store.dispatch(AuthActions.login({ username: this.username, password: this.password }));
  }

  // Pupil follow
  onPasswordFocus() {
    this.isCovered = true;
  }

  onPasswordBlur() {
    this.isCovered = false;

  }
}
