import { Component, inject, input, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { EditTextarea, EditTextareaDataModel, EditTextareaResultModel } from '../../../shared/dialogs/edit-textarea/edit-textarea';
import { EditInputText, EditInputTextDataModel, EditInputTextResultModel } from '../../../shared/dialogs/edit-input-text/edit-input-text';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  imports: [MatIcon, MatButton, MatTooltip],
  selector: 'app-link-element',
  styleUrl: './link-element.css',
  templateUrl: './link-element.html',
})
export class LinkElement implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();
  readonly editable: boolean = true;

  readonly dialog = inject(MatDialog);

  constructor() { }
  edit(): void {
    this.dialog.open<EditInputText, EditInputTextDataModel, EditInputTextResultModel>(EditInputText, {
      data: {
        label: "Title",
        maxLength: 128,
        minLength: 1,
        value: this.elementInfo().title,
      }
    }).afterClosed().subscribe(result => {
      if (result?.value) {
        this.elementInfo().title = result.value;
        this.edited.emit();
      }
    });
  }

  chooseFile(): void {
    this.dialog.open<EditTextarea, EditTextareaDataModel, EditTextareaResultModel>(EditTextarea, {
      data: {
        label: "Link",
        maxLength: 4000,
        minLength: 1,
        value: this.elementInfo().value,
      }
    }).afterClosed().subscribe(result => {
      if (result?.value) {
        this.elementInfo().value = result.value;
        this.edited.emit();
      }
    });
  }
}
