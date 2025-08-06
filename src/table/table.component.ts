import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../app/types';
import { clearShowDetailsTimerSubj, usersSubj } from './UserSubject';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-table',
  standalone: false,
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnInit, OnDestroy {
  users = usersSubj;
  showDetailsTimer: number;
  tableColumns: (keyof User)[] = [];
  userSubsc: Subscription;
  clearShowDeTimerSubs: Subscription;
  constructor(private route: ActivatedRoute, private router: Router) {
    this.route.data.subscribe((data) => {
      if (data.hasOwnProperty('users')) {
        this.users.next(data['users']);
      }
    });
  }

  ngOnInit() {
    this.userSubsc = this.users.subscribe((data) => {
      if (data && data.length > 0) {
        this.tableColumns = Object.keys(data[0]) as (keyof User)[];
      }
    });
    this.clearShowDeTimerSubs = clearShowDetailsTimerSubj.subscribe(() => {
      if (this.showDetailsTimer) {
        clearTimeout(this.showDetailsTimer);
        this.showDetailsTimer = null;
      }
    });
  }

  showDetails(id: string) {
    if (this.showDetailsTimer) {
      clearTimeout(this.showDetailsTimer);
      this.showDetailsTimer = null;
    }
    this.showDetailsTimer = window.setTimeout(() => {
      this.router.navigate([id], { relativeTo: this.route });
    }, 500);
  }

  ngOnDestroy() {
    if (this.clearShowDeTimerSubs) {
      this.clearShowDeTimerSubs.unsubscribe();
    }
    if (this.userSubsc) {
      this.userSubsc.unsubscribe();
    }
  }
}
