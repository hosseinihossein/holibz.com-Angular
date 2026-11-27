import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-tab-element',
  styleUrl: './tab-element.css',
  templateUrl: './tab-element.html',
})
export class TabElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
