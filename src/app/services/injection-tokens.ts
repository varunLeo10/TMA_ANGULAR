import { InjectionToken } from '@angular/core';

export const API_URL = new InjectionToken('API_URL', {
  providedIn: 'root',
  factory: () =>
    'https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json',
});
