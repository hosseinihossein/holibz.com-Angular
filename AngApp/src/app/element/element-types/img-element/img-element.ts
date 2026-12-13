import { Component, computed, inject, input, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatDialog } from '@angular/material/dialog';
import { NgOptimizedImage } from '@angular/common';
import { EditInputText, EditInputTextDataModel, EditInputTextResultModel } from '../../../shared/dialogs/edit-input-text/edit-input-text';
import { GetImage, GetImage_DataModel, GetImage_ResultModel } from '../../../shared/dialogs/get-image/get-image';
import { ElementService } from '../../element-service';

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
  readonly elmntService = inject(ElementService);

  readonly editable: boolean = false;

  readonly imageUrl = computed(() =>
    this.elmntService.getElementFileUrl(this.elementInfo())
  );

  constructor() { }

  edit(): void {
    this.dialog.open<EditInputText, EditInputTextDataModel, EditInputTextResultModel>(EditInputText, {
      data: {
        label: "Image Title",
        maxLength: 60,
        value: this.elementInfo().value,
      }
    }).afterClosed().subscribe(result => {
      if (result?.value) {
        this.elementInfo().title = result.value;
        this.edited.emit();
      }
    });
  }
  chooseFile(): void {
    this.dialog.open<GetImage, GetImage_DataModel, GetImage_ResultModel>(GetImage, {
      /*data: {
        
      }*/
    }).afterClosed().subscribe(result => {
      if (result?.file) {
        this.elementInfo().file = result.file;
        this.edited.emit();
      }
    });
  }

  openLargeImage() {
    //this.dialog.open(LargeImg, {data:{imgSrc:this.elementModel().value, imgTitle: this.elementModel().title}});
  }
}
