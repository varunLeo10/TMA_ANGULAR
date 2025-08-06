import { Component, OnInit } from '@angular/core';
import { usersSubj } from '../UserSubject';
import { User } from '../../app/types';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail',
  standalone: false,
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
})
export class DetailComponent {
  user: User;
  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe((param) => {
      const detailId = param.get('detailId');
      const users = usersSubj.getValue();
      this.user = users.find((user) => user.id === detailId);
    });
  }
}
