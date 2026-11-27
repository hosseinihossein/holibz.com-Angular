import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-h1-element',
  styleUrl: './h1-element.css',
  templateUrl: './h1-element.html',
})
export class H1Element {
  readonly elementInfo = input.required<ElementInfoModel>();
  /*headingInitialized = output<HTMLHeadingElement>();
  headingElement = viewChild.required<ElementRef<HTMLHeadingElement>>("headingElement");

  ngAfterViewInit(): void {
    this.headingInitialized.emit(this.headingElement().nativeElement);
  }*/
}
