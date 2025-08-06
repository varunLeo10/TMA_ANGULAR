import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableRoutingModule } from './table-routing.module';
import { TableComponent } from './table.component';
import { EditableDirective } from './directives/editable.directive';
import { DetailComponent } from './detail/detail.component';

@NgModule({
  declarations: [TableComponent, EditableDirective, DetailComponent],
  imports: [CommonModule, TableRoutingModule],
})
export class TableModule {}
