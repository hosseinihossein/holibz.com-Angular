import { Component, computed, ElementRef, inject, input, InputSignal, output, OutputEmitterRef, signal, viewChild } from '@angular/core';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { H1Element } from '../element-types/h1-element/h1-element';
import { H2Element } from '../element-types/h2-element/h2-element';
import { PElement } from '../element-types/p-element/p-element';
import { CodeElement } from '../element-types/code-element/code-element';
import { FileElement } from '../element-types/file-element/file-element';
import { HanddrawElement } from '../element-types/handdraw-element/handdraw-element';
import { ImgElement } from '../element-types/img-element/img-element';
import { LinkElement } from '../element-types/link-element/link-element';
import { TabElement } from '../element-types/tab-element/tab-element';
import { TableElement } from '../element-types/table-element/table-element';
import { VideoElement } from '../element-types/video-element/video-element';
import { VoiceElement } from '../element-types/voice-element/voice-element';
import { YoutubeElement } from '../element-types/youtube-element/youtube-element';
import { ElementService } from '../element-service';
import { CdkDragHandle } from '@angular/cdk/drag-drop';

@Component({
  imports: [MatCard, MatCardHeader, MatCardContent, MatIconButton, MatIcon, MatMenu, MatMenuItem,
    MatMenuTrigger, H1Element, H2Element, PElement, CodeElement, FileElement, HanddrawElement,
    ImgElement, LinkElement, TabElement, TableElement, VideoElement, VoiceElement, YoutubeElement,
    MatCardActions, MatButton, CdkDragHandle],
  selector: 'app-element-card',
  styleUrl: './element-card.css',
  templateUrl: './element-card.html',
})
export class ElementCard {
  readonly elementInfoModel = input.required<ElementInfoModel>();
  readonly editMode = input<boolean>(false);
  readonly delete = output();
  readonly edited = output();

  readonly elementRef = inject(ElementRef);
  readonly elementService = inject(ElementService);

  readonly isNewTemplate = computed(() => this.elementInfoModel().id.startsWith("template-") ? true : false);
  readonly isIdUpdated = computed(() => this.elementInfoModel().id.indexOf("_") >= 0 ? true : false);

  readonly moreMenuOpened = signal(false);

  readonly childElement = viewChild<ElementRef<BaseElement>>("childElement");

  constructor() { }

  editElement() {
    this.childElement()?.nativeElement.edit();
  }

}

export const ElementTypes = ["h1", "h2", "p", "code", "num-list", "bul-list", "handdraw", "img", "video", "youtube", "voice", "file", "link", "table", "tab"] as const;
export type ElementType = (typeof ElementTypes)[number];
//"h1" | "h2" | "p" | "img" | "code" | "file" | "link" | "video" | "voice" | "youtube" | "handdraw" | "table" | "tab";

export interface ElementInfoModel {
  id: string;
  ownerId: string;
  type: ElementType;
  value: string;
  order: number;
  title?: string;
  lastUpdatedAt: Date;
  createdAt: Date;
}

export interface BaseElement {
  elementInfo: InputSignal<ElementInfoModel>;
  edited: OutputEmitterRef<void>;
  editable: boolean;
  edit(): void;
}
