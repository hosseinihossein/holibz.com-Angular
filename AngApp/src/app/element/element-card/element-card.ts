import { Component, computed, ElementRef, inject, input, InputSignal, linkedSignal, model, output, OutputEmitterRef, signal, viewChild } from '@angular/core';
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
import { Element_ChangesModel, ElementService } from '../element-service';
import { CdkDragHandle } from '@angular/cdk/drag-drop';
import { catchError, concatMap, delay, map, Observable, of, tap } from 'rxjs';
import { WaitSpinner } from '../../shared/components/wait-spinner/wait-spinner';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  imports: [MatCard, MatCardHeader, MatCardContent, MatIconButton, MatIcon, MatMenu, MatMenuItem,
    MatMenuTrigger, H1Element, H2Element, PElement, CodeElement, FileElement, HanddrawElement,
    ImgElement, LinkElement, TabElement, TableElement, VideoElement, VoiceElement, YoutubeElement,
    MatCardActions, MatButton, CdkDragHandle, WaitSpinner, MatTooltip],
  selector: 'app-element-card',
  styleUrl: './element-card.css',
  templateUrl: './element-card.html',
})
export class ElementCard {
  readonly elementInfo = input.required<ElementInfoModel>();
  readonly editMode = input<boolean>(false);
  readonly saveNeeded = input<boolean>(false);
  readonly overallStatus = input<'waiting' | 'saved' | null>(null);
  readonly delete = output();
  readonly edited = output();

  readonly elementRef = inject(ElementRef);
  readonly elementService = inject(ElementService);

  readonly isNewTemplate = computed(() => this.elementInfo()._id.startsWith("template-") ? true : false);
  readonly isIdUpdated = computed(() => this.elementInfo()._id.indexOf("_") >= 0 ? true : false);

  readonly moreMenuOpened = signal(false);
  readonly status = linkedSignal<'waiting' | 'saving' | 'saved' | 'failed' | null>(() => this.overallStatus());
  readonly progress = signal(0);
  readonly editBtnName = computed<string>(() =>
    FileElementTypes.includes(this.elementInfo().type) || this.elementInfo().type === 'link' ?
      "Edit Title" :
      "Edit"
  );
  readonly chooseFileBtnName = computed<string>(() => {
    switch (this.elementInfo().type) {
      case 'img':
        return "Choose Image";
      case 'file':
        return "Choose File";
      case 'handdraw':
        return "Draw";
      case 'link':
        return "Set Url";
      default:
        return "Select";
    }
  });

  readonly disableEditBtns = computed(() =>
    this.status() === 'waiting' || this.status() === 'saving'
  );

  readonly childElement = viewChild<BaseElement>("childElement");
  readonly fileEditable = computed(() => {
    if (FileElementTypes.includes(this.elementInfo().type) &&
      this.elementInfo()._id.startsWith("template-")) {
      return true;
    }
    return false;
  });

  constructor() { }

  save(): Observable<boolean> {
    this.status.set('saving');
    if (this.elementInfo()._id.startsWith("template-")) {
      //console.log("Submitting new element: " + JSON.stringify(this.elementInfo(), null, 2));
      return this.elementService.submitNewElement(this.elementInfo()).pipe(
        map(() => {
          if (this.elementInfo().fileStatus) {
            if (this.elementInfo().fileStatus!.completed) {
              this.status.set('saved');
            }
            else if (this.elementInfo().fileStatus!.chunkIndex && this.elementInfo().fileStatus!.totalChunks) {
              this.progress.set(Math.ceil(((this.elementInfo().fileStatus!.chunkIndex! + 1) / this.elementInfo().fileStatus!.totalChunks!) * 100));
            }
          }
          else {
            this.status.set('saved');
          }
          //console.log("Element submitted successfully!");
          return true;
        }),
        catchError(err => {
          this.status.set('failed');
          console.error(`Failed to submit element with ID ${this.elementInfo()._id}:`, err);
          return of(false);// Keep original in list if save failed
        })
      );
    }

    //console.log("Submitting element changes: " + JSON.stringify(this.elementInfo(), null, 2));
    return this.elementService.getElementInfo(this.elementInfo()._id).pipe(
      concatMap(serverInfo => {
        const changes = serverInfo.getDifferencesOfOther(this.elementInfo());
        if (changes) {
          return this.elementService.submitElementChanges(changes).pipe(
            map(() => {
              //this.elementInfo().status = { completed: true };
              this.status.set('saved');
              //console.log("Element changed successfully!");
              return true;
            })
          );
        }

        //this.elementInfo().status = { completed: true };
        this.status.set('saved');
        //console.log("Element remained intact.");
        return of(true);
      }),
      catchError(err => {
        //this.elementInfo().status = { completed: false };
        this.status.set('failed');
        console.error(`Failed to submit changes for element with ID ${this.elementInfo()._id}:`, err);
        return of(false);
      })
    );
  }

  trySubmitFileAgain() {
    this.status.set('saving');
    if (FileElementTypes.includes(this.elementInfo().type) && this.elementInfo().file) {
      if (this.elementInfo().fileStatus && !this.elementInfo().fileStatus!.completed) {
        this.elementService.submitFile(
          this.elementInfo(), this.elementInfo().file!, this.elementInfo().fileStatus!.chunkIndex! + 1
        ).subscribe({
          complete: () => this.status.set('saved'),
          error: err => {
            this.status.set('failed');
            console.error("Failed to save file: " + JSON.stringify(err));
          }
        });
      }
    }
  }

}

export const ElementTypes = ["h1", "h2", "p", "code", "num-list", "bul-list", "handdraw", "img", "video", "youtube", "voice", "file", "link", "table", "tab"] as const;
export type ElementType = (typeof ElementTypes)[number];
//"h1" | "h2" | "p" | "img" | "code" | "file" | "link" | "video" | "voice" | "youtube" | "handdraw" | "table" | "tab";
export const FileElementTypes = ["img", "video", "voice", "file", "handdraw"];

export class ElementInfoModel {
  _id: string = null!;
  ownerId?: string = null!;
  parentDocumentId: string = null!;
  type: ElementType = null!;
  value: string = null!;
  order: number = null!;
  title?: string;
  lastUpdatedAt: Date = null!;
  createdAt: Date = null!;
  file?: File;
  fileStatus?: { completed?: boolean, fileSize?: number, chunkIndex?: number, totalChunks?: number };

  constructor(elementInfo: {
    _id?: string,
    ownerId?: string,
    parentDocumentId: string,
    type: ElementType,
    value?: string,
    order?: number,
    title?: string,
    lastUpdatedAt?: Date,
    createdAt?: Date,
    file?: File,
    fileStatus?: { completed?: boolean, fileSize?: number, chunkIndex?: number, totalChunks?: number },
  }) {
    this._id = elementInfo._id ?? `template-${elementInfo.type}`;
    this.ownerId = elementInfo.ownerId;
    this.parentDocumentId = elementInfo.parentDocumentId;
    this.type = elementInfo.type;
    this.order = elementInfo.order ?? 0;
    this.title = elementInfo.title;
    this.lastUpdatedAt = elementInfo.lastUpdatedAt ?? new Date(Date.now());
    this.createdAt = elementInfo.createdAt ?? new Date(Date.now());
    this.file = elementInfo.file;
    this.fileStatus = elementInfo.fileStatus;

    if (elementInfo.value) {
      this.value = elementInfo.value;
    }
    else {
      switch (elementInfo.type) {
        case "code":
          this.value = `Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Ipsa, quos officia deserunt accusamus beatae sequi!`;
          break;
        case "file":
          this.value = '/Logo/HoLibz_Logo_Light_Blue_360.webp';
          if (!this.title) {
            this.title = 'File';
          }
          break;
        case "h1":
          this.value = 'Main Heading';
          break;
        case "h2":
          this.value = 'Sub-Heading';
          break;
        case "handdraw":
          this.value = 'https://img.icons8.com/ios/100/sign-up.png';
          if (!this.title) {
            this.title = 'Hand Drawing';
          }
          break;
        case "img":
          this.value = '/Logo/HoLibz_Logo_Light_Blue_360.webp';
          if (!this.title) {
            this.title = 'Image';
          }
          break;
        case "link":
          this.value = 'https://holibz.com';
          if (!this.title) {
            this.title = 'holibz';
          }
          break;
        case "p":
          this.value = 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?';
          break;
        case "tab":
        case "table":
        case "video":
        case "voice":
        case "youtube":
        case "bul-list":
        case "num-list":
        default:
          break;
      }
    }
  }

  getDifferencesOfOther(other: ElementInfoModel): { _id: string, value?: string, order?: number, title?: string } | null {
    if (this === other) return null;

    if (!(other instanceof ElementInfoModel)) throw ("!(other instanceof ElementInfoModel)");

    if (this._id !== other._id) throw ("this._id !== other._id");

    let result: Element_ChangesModel = {
      _id: this._id,
      value: other.value,
      order: other.order,
      title: other.title,
    }

    if (this.value === other.value) {
      delete result.value;
    }
    if (this.order === other.order) {
      delete result.order;
    }
    if (this.title === other.title) {
      delete result.title;
    }

    if (!('order' in result) &&
      !('title' in result) &&
      !('value' in result)
    ) {
      return null;
    }
    return result;
  }
}

export interface BaseElement {
  elementInfo: InputSignal<ElementInfoModel>;
  edited: OutputEmitterRef<void>;
  edit(): void;
  chooseFile(): void;
}
