import { Component, inject, input, output, OutputEmitterRef } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatDialog } from '@angular/material/dialog';
import { EditTextarea, EditTextareaDataModel, EditTextareaResultModel } from '../../../shared/dialogs/edit-textarea/edit-textarea';

@Component({
  imports: [],
  selector: 'app-p-element',
  styleUrl: './p-element.css',
  templateUrl: './p-element.html',
})
export class PElement implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();
  readonly editable: boolean = true;

  readonly dialog = inject(MatDialog);

  constructor() { }
  chooseFile(): void {
    throw new Error('Method not implemented.');
  }

  edit(): void {
    this.dialog.open<EditTextarea, EditTextareaDataModel, EditTextareaResultModel>(EditTextarea, {
      data: {
        label: "Paragraph",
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
