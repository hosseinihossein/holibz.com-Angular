import { NgOptimizedImage } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { DocumentService } from '../document-service';
import { DocCardInfo } from '../document-card/document-card';

@Component({
  imports: [
    MatCard, MatCardHeader, NgOptimizedImage, MatCardTitle, MatCardContent
  ],
  selector: 'app-document-mini-card',
  styleUrl: './document-mini-card.css',
  templateUrl: './document-mini-card.html',
})
export class DocumentMiniCard {
  readonly docId = input.required<string>();

  readonly docService = inject(DocumentService);

  readonly docCardInfo = httpResource<DocCardInfo>(() =>
    this.docService.GetDocCardInfo_Url + this.docId()
  );

  readonly docImageUrl = computed(() =>
    this.docService.getDocumentImage(this.docCardInfo.value())
  );

  readonly appearance = signal<"outlined" | "raised" | "filled">("outlined");

  constructor() { }

  raiseCard() {
    this.appearance.set("raised");
  }
  outlineCard() {
    this.appearance.set("outlined");
  }
}

/*export interface DocMiniCardInfo {
  _id: string;
  title: string;
  description?: string | null;
  hasImage?: boolean;
  imageVersion?: number;
  imageSize?: number;
}*/
