import { Component, inject, input, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { NgOptimizedImage } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-handdraw-element',
  styleUrl: './handdraw-element.css',
  templateUrl: './handdraw-element.html',
})
export class HanddrawElement implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();

  readonly editable: boolean = false;

  readonly dialog = inject(MatDialog);

  constructor() { }
  chooseFile(): void {
    throw new Error('Method not implemented.');
  }

  edit(): void {
    throw new Error('Method not implemented.');
  }

  openLargeImage() {
    //this.dialog.open(LargeImg, { data: { imgSrc: this.elementModel().value, imgTitle: this.elementModel().title } });
  }
}
