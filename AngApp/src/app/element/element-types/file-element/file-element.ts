import { Component, input, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatIcon, MatFabButton],
  selector: 'app-file-element',
  styleUrl: './file-element.css',
  templateUrl: './file-element.html',
})
export class FileElement implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();
  readonly editable: boolean = false;
  edit(): void {
    throw new Error('Method not implemented.');
  }
}
