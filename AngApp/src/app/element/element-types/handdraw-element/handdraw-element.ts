import { Component, inject, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';
import { NgOptimizedImage } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-handdraw-element',
  styleUrl: './handdraw-element.css',
  templateUrl: './handdraw-element.html',
})
export class HanddrawElement {
  readonly elementInfo = input.required<ElementInfoModel>();

  readonly dialog = inject(MatDialog);

  openLargeImage() {
    //this.dialog.open(LargeImg, { data: { imgSrc: this.elementModel().value, imgTitle: this.elementModel().title } });
  }
}
