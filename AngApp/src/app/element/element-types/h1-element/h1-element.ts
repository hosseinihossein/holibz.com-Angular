import { Component, ElementRef, inject, input, output, OutputEmitterRef, viewChild } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatDialog } from '@angular/material/dialog';
import { EditInputText, EditInputTextDataModel, EditInputTextResultModel } from '../../../shared/dialogs/edit-input-text/edit-input-text';

@Component({
  imports: [],
  selector: 'app-h1-element',
  styleUrl: './h1-element.css',
  templateUrl: './h1-element.html',
})
export class H1Element implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();
  readonly editable: boolean = true;

  readonly dialog = inject(MatDialog);

  constructor() { }
  chooseFile(): void {
    throw new Error('Method not implemented.');
  }

  edit(): void {
    this.dialog.open<EditInputText, EditInputTextDataModel, EditInputTextResultModel>(EditInputText, {
      data: {
        label: "Main Heading",
        maxLength: 128,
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
