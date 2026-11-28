import { Component, inject, input, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatDialog } from '@angular/material/dialog';
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-img-element',
  styleUrl: './img-element.css',
  templateUrl: './img-element.html',
})
export class ImgElement implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();

  readonly dialog = inject(MatDialog);

  readonly editable: boolean = false;

  edit(): void {
    throw new Error('Method not implemented.');
  }

  openLargeImage() {
    //this.dialog.open(LargeImg, {data:{imgSrc:this.elementModel().value, imgTitle: this.elementModel().title}});
  }
}
