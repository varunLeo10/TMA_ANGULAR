import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ApiService } from '../../app/services/api.service';
import { User } from '../../app/types';

export const tableviewResolver: ResolveFn<User[]> = (route, state) => {
  const apiService = inject(ApiService);
  return apiService.loadUsers();
};
