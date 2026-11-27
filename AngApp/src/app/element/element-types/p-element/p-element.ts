import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-p-element',
  styleUrl: './p-element.css',
  templateUrl: './p-element.html',
})
export class PElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
