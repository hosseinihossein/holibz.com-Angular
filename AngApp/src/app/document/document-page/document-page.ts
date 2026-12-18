import { NgOptimizedImage } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed, effect, inject, input, linkedSignal, OnDestroy, signal, viewChild } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard, MatCardHeader, MatCardTitle, MatCardSubtitle, MatCardContent, MatCardActions } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IdentityService } from '../../identity/identity-service';
import { ProfileService } from '../../user-account/profile/profile-service';
import { DocCardInfo } from '../document-card/document-card';
import { DocumentService } from '../document-service';
import { CardTag } from '../../shared/components/card-tag/card-tag';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { toSignal } from '@angular/core/rxjs-interop';
import { ElementList } from '../../element/element-list/element-list';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmOperation, ConfirmOperationDataModel, ConfirmOperationResultModel } from '../../shared/dialogs/confirm-operation/confirm-operation';
import { ElementInfoModel } from '../../element/element-card/element-card';
import { ElementService } from '../../element/element-service';
import { UserProfileInfo } from '../../user-account/profile/profile';
import { WaitSpinner } from '../../shared/components/wait-spinner/wait-spinner';
import { DocumentPageSharedService } from './document-page-shared-service';

@Component({
  imports: [
    MatCard, MatCardHeader, MatCardSubtitle, MatCardContent, MatCardActions,
    MatButton, MatIconButton, MatIcon, MatTooltip, NgOptimizedImage, RouterLink, CardTag,
    MatMenu, MatMenuItem, MatMenuTrigger, ElementList, WaitSpinner
  ],
  selector: 'app-document-page',
  styleUrl: './document-page.css',
  templateUrl: './document-page.html',
  host: {
    '(window:beforeunload)': 'unloadNotification($event)'
  }
})
export class DocumentPage implements OnDestroy {
  readonly docService = inject(DocumentService);
  readonly identityService = inject(IdentityService);
  readonly profileService = inject(ProfileService);
  readonly activatedRoute = inject(ActivatedRoute);
  readonly dialog = inject(MatDialog);
  readonly elementService = inject(ElementService);
  readonly sharedService = inject(DocumentPageSharedService);

  private params = toSignal(this.activatedRoute.paramMap);
  readonly docId = computed(() => this.params()?.get("docId"));

  readonly docCardInfo = httpResource<DocCardInfo>(() =>
    this.docId() ?
      this.docService.GetDocCardInfo_Url + this.docId() :
      undefined
  );

  readonly docImageUrl = computed(() =>
    this.docService.getDocumentImage(this.docCardInfo.value())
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

  /*private readonly elementInfoModelsResource = httpResource<ElementInfoModel[]>(() =>
    this.docId() ?
      this.elementService.GetElementInfoModelsOfDoc_Url + this.docId() :
      undefined
  );*/
  /*readonly elementInfoModels = linkedSignal<ElementInfoModel[]>(() =>
    this.sharedService.elementInfoModelsResource.value() ?? []
  );*/

  //readonly editMode = signal(false);
  //readonly saveNeeded = signal(false);

  readonly elementList = viewChild.required<ElementList>(ElementList);

  readonly waitSpinnerForDocIntro = linkedSignal(() =>
    this.docCardInfo.value() ? false : true
  );
  readonly waitSpinnerForElements = linkedSignal(() =>
    this.sharedService.elementInfoModelsResource.value() ? false : true
  );

  constructor() {
    effect(() => {
      this.sharedService.docId.set(this.docId());
      this.sharedService.isMine.set(this.isMine());
    });
    effect(() => {
      if (this.sharedService.saveChanges()) {
        this.sharedService.saveChanges.set(false);
        this.saveChanges();
      }
    });
    effect(() => {
      if (this.sharedService.cancelChanges()) {
        this.sharedService.cancelChanges.set(false);
        this.cancelChanges();
      }
    });
  }
  ngOnDestroy(): void {
    this.sharedService.reset();
  }

  unloadNotification($event: BeforeUnloadEvent): void {
    if (this.sharedService.saveNeeded()) {
      // Standard way to trigger the browser's confirmation dialog
      $event.preventDefault();

      // Required for legacy browser support (e.g., older Chrome/Edge)
      $event.returnValue = '';
    }
  }

  saveChanges() {
    this.elementList().saveChanges();
  }
  cancelChanges() {
    this.dialog.open<ConfirmOperation, ConfirmOperationDataModel, ConfirmOperationResultModel>(
      ConfirmOperation, {
      data: {
        operation: "Cancel The Changes",
        itemName: "This will discard the recent changes!",
      }
    }).afterClosed().subscribe(result => {
      if (result?.confirmed) {
        //this.elementInfoModels.set([...this.elementInfoModels()]);
        this.sharedService.elementInfoModelsResource.reload();
        this.sharedService.saveNeeded.set(false);
      }
    });
  }

}
