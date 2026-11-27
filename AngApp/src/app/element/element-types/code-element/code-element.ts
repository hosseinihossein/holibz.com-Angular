import { Component, ElementRef, inject, input, viewChild } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { Clipboard } from '@angular/cdk/clipboard';

@Component({
  imports: [MatIcon, MatIconButton, MatTooltip],
  selector: 'app-code-element',
  styleUrl: './code-element.css',
  templateUrl: './code-element.html',
})
export class CodeElement {
  readonly elementInfo = input.required<ElementInfoModel>();
  clipboard = inject(Clipboard);
  codePreElement = viewChild<ElementRef<HTMLPreElement>>("codePre");

  copyCode() {
    if (this.codePreElement()) {
      let code = this.codePreElement()!.nativeElement.innerHTML ?? '';
      code = code.replaceAll("&lt;", "<");
      code = code.replaceAll("&gt;", ">");
      this.clipboard.copy(code);
    }
  }
}
