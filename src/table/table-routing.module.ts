import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TableComponent } from './table.component';
import { tableviewResolver } from './resolvers/tableview.resolver';
import { DetailComponent } from './detail/detail.component';
import { tabledetailGuard } from './guards/tabledetail.guard';

const routes: Routes = [
  {
    path: '',
    component: TableComponent,
    resolve: {
      users: tableviewResolver,
    },
  },
  {
    path: ':detailId',
    component: DetailComponent,
    canActivate: [tabledetailGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TableRoutingModule {}
