import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard, MatCardHeader, MatCardTitle, MatCardSubtitle, MatCardContent, MatCardActions } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { DocumentService } from '../document-service';
import { httpResource } from '@angular/common/http';
import { IdentityService } from '../../identity/identity-service';
import { ProfileService } from '../../user-account/profile/profile-service';
import { CardTag } from '../../shared/components/card-tag/card-tag';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { UserProfileInfo } from '../../user-account/profile/profile';

@Component({
  imports: [MatCard, MatCardHeader, MatCardSubtitle, MatCardContent, MatCardActions,
    MatButton, MatIconButton, MatIcon, NgOptimizedImage, RouterLink, CardTag, MatMenu,
    MatMenuItem, MatMenuTrigger
  ],
  selector: 'app-document-card',
  styleUrl: './document-card.css',
  templateUrl: './document-card.html',
})
export class DocumentCard {
  readonly docId = input.required<string>();

  readonly docService = inject(DocumentService);
  readonly identityService = inject(IdentityService);
  readonly profileService = inject(ProfileService);

  readonly docCardInfo = httpResource<DocCardInfo>(() =>
    this.docService.GetDocCardInfo_Url + this.docId()
  );

  readonly isMine = computed(() =>
    this.identityService.isAuthenticated() && this.docCardInfo.value() &&
    this.docCardInfo.value()?.ownerId === this.identityService.myIdentityInfo.value()?.id
  );

  private readonly otherOwnerUsername = httpResource<{ username?: string | null }>(() => {
    if (this.docCardInfo.value()) {
      return this.isMine() ? undefined :
        this.identityService.GetUsername_Url + this.docCardInfo.value()?.ownerId
    }
    else return undefined;
  });
  readonly ownerUsername = computed(() => this.docCardInfo.value() && this.isMine() ?
    this.identityService.myIdentityInfo.value()?.userName :
    this.otherOwnerUsername.value()?.username
  );

  private readonly otherOwnerAvatarUrl = httpResource<UserProfileInfo>(() => {
    if (this.docCardInfo.value()) {
      return this.isMine() ? undefined :
        this.profileService.GetProfileInfo_Url + this.docCardInfo.value()?.ownerId
    }
    else return undefined;
  },
    { parse: (res: any) => res === null ? undefined : res }
  );
  readonly ownerAvatarUrl = computed(() => this.docCardInfo.value() && this.isMine() ?
    this.profileService.getAvatarUrl(this.profileService.myProfileInfo.value()) :
    this.profileService.getAvatarUrl(this.otherOwnerAvatarUrl.value())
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
  removeDocumentFromParentShelf() {
    if (this.isMine() && this.docCardInfo.value()) {
      //this.removeFromShelf.emit(this.documentCardModel()!.guid);
    }
  }
}

export interface DocCardInfo {
  _id: string;
  ownerId: string;
  title: string;
  description?: string | null;
  hasImage?: boolean;
  imageVersion?: number;
  imageSize?: number;
  reviewId: string;
}