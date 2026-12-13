import { Component, ElementRef, inject, input, InputSignal, output, OutputEmitterRef, viewChild } from '@angular/core';
import { BaseElement, ElementInfoModel } from '../../element-card/element-card';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { Clipboard } from '@angular/cdk/clipboard';
import { MatDialog } from '@angular/material/dialog';
import { EditTextarea, EditTextareaDataModel, EditTextareaResultModel } from '../../../shared/dialogs/edit-textarea/edit-textarea';
import { ElementService } from '../../element-service';

@Component({
  imports: [MatIcon, MatIconButton, MatTooltip],
  selector: 'app-code-element',
  styleUrl: './code-element.css',
  templateUrl: './code-element.html',
})
export class CodeElement implements BaseElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly edited: OutputEmitterRef<void> = output();

  readonly editable: boolean = true;

  readonly clipboard = inject(Clipboard);
  readonly dialog = inject(MatDialog);
  readonly elementService = inject(ElementService);

  codePreElement = viewChild<ElementRef<HTMLPreElement>>("codePre");

  constructor() { }
  chooseFile(): void {
    throw new Error('Method not implemented.');
  }

  copyCode() {
    if (this.codePreElement()) {
      let code = this.codePreElement()!.nativeElement.innerHTML ?? '';
      code = code.replaceAll("&lt;", "<");
      code = code.replaceAll("&gt;", ">");
      this.clipboard.copy(code);
    }
  }
  edit(): void {
    this.dialog.open<EditTextarea, EditTextareaDataModel, EditTextareaResultModel>(EditTextarea, {
      data: {
        label: "Code Block",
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
