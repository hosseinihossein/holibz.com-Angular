import { Component, inject, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';
import { MatDialog } from '@angular/material/dialog';
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-img-element',
  styleUrl: './img-element.css',
  templateUrl: './img-element.html',
})
export class ImgElement {
  readonly elementInfo = input.required<ElementInfoModel>();

  readonly dialog = inject(MatDialog);

  openLargeImage() {
    //this.dialog.open(LargeImg, {data:{imgSrc:this.elementModel().value, imgTitle: this.elementModel().title}});
  }
}
