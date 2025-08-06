import { Inject, Injectable } from '@angular/core';
import { API_URL } from './injection-tokens';
import { HttpClient } from '@angular/common/http';
import { User } from '../types';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(
    @Inject(API_URL) private apiUrl: string,
    private http: HttpClient
  ) {}

  loadUsers() {
    return this.http.get<User[]>(this.apiUrl);
  }
}
