import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../../core/models/user.model';
import { map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000/users';
  currentUser = signal<User | null>(null);

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<User | null> {
    return this.http.get<User[]>(`${this.apiUrl}?username=${username}&password=${password}`)
      .pipe(map(users => users.length ? users[0] : null));
  }

  register(newUser: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, newUser);
  }

  logout() {
    this.currentUser.set(null);
  }
}
