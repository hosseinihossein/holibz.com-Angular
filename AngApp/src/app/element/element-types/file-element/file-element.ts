import { Component, inject, input, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { GetFile, GetFile_DataModel, GetFile_ResultModel } from '../../../shared/dialogs/get-file/get-file';
import { EditInputText, EditInputTextDataModel, EditInputTextResultModel } from '../../../shared/dialogs/edit-input-text/edit-input-text';

@Component({
  imports: [MatIcon, MatFabButton],
  selector: 'app-file-element',
  styleUrl: './file-element.css',
  templateUrl: './file-element.html',
})
export class FileElement implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();

  readonly dialog = inject(MatDialog);

  edit(): void {
    this.dialog.open<EditInputText, EditInputTextDataModel, EditInputTextResultModel>(EditInputText, {
      data: {
        label: "File Title",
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
    this.dialog.open<GetFile, GetFile_DataModel, GetFile_ResultModel>(GetFile, {
      /*data: {
        
      }*/
    }).afterClosed().subscribe(result => {
      if (result?.file) {
        this.elementInfo().file = result.file;
        this.edited.emit();
      }
    });
  }
}
