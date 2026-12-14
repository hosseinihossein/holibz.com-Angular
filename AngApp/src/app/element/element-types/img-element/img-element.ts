import { Component, computed, inject, input, linkedSignal, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatDialog } from '@angular/material/dialog';
import { NgOptimizedImage } from '@angular/common';
import { EditInputText, EditInputTextDataModel, EditInputTextResultModel } from '../../../shared/dialogs/edit-input-text/edit-input-text';
import { GetImage, GetImage_DataModel, GetImage_ResultModel } from '../../../shared/dialogs/get-image/get-image';
import { ElementService } from '../../element-service';
import { MatTooltip } from '@angular/material/tooltip';
import { LargeImg } from '../../../shared/dialogs/large-img/large-img';

@Component({
  imports: [NgOptimizedImage, MatTooltip],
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

  readonly imageUrl = linkedSignal(() => {
    return this.elmntService.getElementFileUrl(this.elementInfo())
  });
  readonly title = linkedSignal(() => this.elementInfo().title);

  constructor() { }

  edit(): void {
    this.dialog.open<EditInputText, EditInputTextDataModel, EditInputTextResultModel>(EditInputText, {
      data: {
        label: "Image Title",
        maxLength: 60,
        value: this.elementInfo().title,
      }
    }).afterClosed().subscribe(result => {
      if (result?.value) {
        this.elementInfo().title = result.value;
        this.title.set(this.elementInfo().title);
        this.edited.emit();
      }
    });
  }
  chooseFile(): void {
    this.dialog.open<GetImage, GetImage_DataModel, GetImage_ResultModel>(GetImage,
      /* {data: {}}*/
    ).afterClosed().subscribe(result => {
      if (result?.file) {
        this.elementInfo().file = result.file;
        this.elementInfo().title = result.file.name.substring(0, 60);

        const reader = new FileReader(); // Create a FileReader instance
        // Load the image as a Data URL
        reader.onload = (e) => {
          this.imageUrl.set(e.target!.result as string);
        };
        reader.readAsDataURL(this.elementInfo().file!); // Read the file as a Data URL

        this.title.set(this.elementInfo().title);

        this.edited.emit();
      }
    });
  }

  openLargeImage() {
    this.dialog.open(LargeImg, { data: { imgSrc: this.imageUrl(), imgTitle: this.title() } });
  }
}
