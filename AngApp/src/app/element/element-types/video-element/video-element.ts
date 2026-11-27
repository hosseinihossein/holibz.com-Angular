import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-video-element',
  styleUrl: './video-element.css',
  templateUrl: './video-element.html',
})
export class VideoElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
