import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-table-element',
  styleUrl: './table-element.css',
  templateUrl: './table-element.html',
})
export class TableElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
