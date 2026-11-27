import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatIcon, MatButton],
  selector: 'app-link-element',
  styleUrl: './link-element.css',
  templateUrl: './link-element.html',
})
export class LinkElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
