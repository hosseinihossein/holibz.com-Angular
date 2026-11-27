import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatIcon, MatFabButton],
  selector: 'app-file-element',
  styleUrl: './file-element.css',
  templateUrl: './file-element.html',
})
export class FileElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
