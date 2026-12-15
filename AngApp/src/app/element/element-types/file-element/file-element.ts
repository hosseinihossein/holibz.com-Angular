import { Component, computed, inject, input, linkedSignal, OnDestroy, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { GetFile, GetFile_DataModel, GetFile_ResultModel } from '../../../shared/dialogs/get-file/get-file';
import { EditInputText, EditInputTextDataModel, EditInputTextResultModel } from '../../../shared/dialogs/edit-input-text/edit-input-text';
import { ElementService } from '../../element-service';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  imports: [MatIcon, MatFabButton, MatTooltip],
  selector: 'app-file-element',
  styleUrl: './file-element.css',
  templateUrl: './file-element.html',
})
export class FileElement implements BaseElement, OnDestroy {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();

  readonly dialog = inject(MatDialog);
  readonly elmntService = inject(ElementService);

  readonly fileUrl = linkedSignal(() =>
    this.elmntService.getElementFileUrl(this.elementInfo())
  );
  readonly title = linkedSignal(() => this.elementInfo().title);

  constructor() { }

  ngOnDestroy(): void {
    this.cleanupUrl();
  }

  edit(): void {
    this.dialog.open<EditInputText, EditInputTextDataModel, EditInputTextResultModel>(EditInputText, {
      data: {
        label: "File Title",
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
    this.dialog.open<GetFile, GetFile_DataModel, GetFile_ResultModel>(GetFile, {
      /*data: {
        
      }*/
    }).afterClosed().subscribe(result => {
      if (result?.file) {
        this.elementInfo().file = result.file;
        this.elementInfo().title = result.file.name.substring(0, 60);

        this.cleanupUrl();
        this.fileUrl.set(URL.createObjectURL(result.file));
        this.title.set(this.elementInfo().title);

        this.edited.emit();
      }
    });
  }

  private cleanupUrl() {
    if (this.fileUrl()) {
      URL.revokeObjectURL(this.fileUrl()!);
    }
    this.fileUrl.set(null);
  }
}
