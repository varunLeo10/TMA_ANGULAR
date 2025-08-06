import { BehaviorSubject, Subject } from 'rxjs';
import { User } from '../app/types';

export const usersSubj = new BehaviorSubject<User[]>(null);
export const clearShowDetailsTimerSubj = new Subject<void>();
