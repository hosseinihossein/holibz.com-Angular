import { Component, input } from '@angular/core';
import { ElementInfoModel } from '../../element-card/element-card';

@Component({
  imports: [],
  selector: 'app-voice-element',
  styleUrl: './voice-element.css',
  templateUrl: './voice-element.html',
})
export class VoiceElement {
  readonly elementInfo = input.required<ElementInfoModel>();
}
