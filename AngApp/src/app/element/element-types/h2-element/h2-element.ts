import { Component, ElementRef, inject, input, output, OutputEmitterRef, viewChild } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatDialog } from '@angular/material/dialog';
import { EditInputText, EditInputTextDataModel, EditInputTextResultModel } from '../../../shared/dialogs/edit-input-text/edit-input-text';

@Component({
  imports: [],
  selector: 'app-h2-element',
  styleUrl: './h2-element.css',
  templateUrl: './h2-element.html',
})
export class H2Element implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();
  editable: boolean = true;

  readonly dialog = inject(MatDialog);

  constructor() { }
  chooseFile(): void {
    throw new Error('Method not implemented.');
  }

  edit(): void {
    this.dialog.open<EditInputText, EditInputTextDataModel, EditInputTextResultModel>(EditInputText, {
      data: {
        label: "Sub-Heading",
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
