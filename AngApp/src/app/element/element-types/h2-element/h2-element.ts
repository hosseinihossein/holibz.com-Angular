import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-h2-element',
  styleUrl: './h2-element.css',
  templateUrl: './h2-element.html',
})
export class H2Element {
  readonly elementInfo = input.required<ElementInfoModel>();
  /*headingInitialized = output<HTMLHeadingElement>();
  headingElement = viewChild.required<ElementRef<HTMLHeadingElement>>("headingElement");

  ngAfterViewInit(): void {
    this.headingInitialized.emit(this.headingElement().nativeElement);
  }*/
}
