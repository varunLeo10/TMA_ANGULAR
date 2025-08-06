import { CanActivateFn } from '@angular/router';
import { usersSubj } from '../UserSubject';

export const tabledetailGuard: CanActivateFn = (route, state) => {
  const users = usersSubj.getValue();
  if (
    users &&
    users?.length > 0 &&
    users.find((user) => user.id === route.paramMap.get('detailId'))
  ) {
    return true;
  }
  return false;
};
