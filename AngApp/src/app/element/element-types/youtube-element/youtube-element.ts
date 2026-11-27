import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-youtube-element',
  styleUrl: './youtube-element.css',
  templateUrl: './youtube-element.html',
})
export class YoutubeElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
