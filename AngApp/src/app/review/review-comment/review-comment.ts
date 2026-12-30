import { DatePipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { MatIconButton } from '@angular/material/button';
import { httpResource } from '@angular/common/http';
import { ReviewService } from '../review-service';
import { WaitSpinner } from '../../shared/components/wait-spinner/wait-spinner';
import { ProfileService } from '../../user-account/profile/profile-service';
import { ProfileBrief } from '../../user-account/profile/profile';
import { IdentityService } from '../../identity/identity-service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmOperation, ConfirmOperationDataModel, ConfirmOperationResultModel } from '../../shared/dialogs/confirm-operation/confirm-operation';
import { DocumentPageSharedService } from '../../document/document-page/document-page-shared-service';

@Component({
  imports: [MatCardModule, RouterLink, NgOptimizedImage, MatIcon, DatePipe, MatMenu, MatMenuItem,
    MatMenuTrigger, WaitSpinner, MatIconButton],
  selector: 'app-review-comment',
  styleUrl: './review-comment.css',
  templateUrl: './review-comment.html',
})
export class ReviewComment {
  readonly commentId = input.required<string>();
  readonly deleted = output();

  readonly identityService = inject(IdentityService);
  readonly reviewService = inject(ReviewService);
  readonly profileService = inject(ProfileService);
  readonly dialog = inject(MatDialog);
  readonly docPageSharedService = inject(DocumentPageSharedService);

  readonly commentInfoResource = httpResource<CommentInfo>(() =>
    this.commentId() ?
      {
        url: this.reviewService.GetCommentInfo_Url,
        params: {
          'commentId': this.commentId(),
        },
      }
      : undefined
  );
  readonly commentInfo = computed(() => this.commentInfoResource.value());
  readonly isPinned = linkedSignal(() => this.commentInfo()?.isPinned);

  readonly isMine = computed(() =>
    this.identityService.isAuthenticated() &&
    this.commentInfoResource.value() &&
    this.commentInfoResource.value()!.writerId === this.identityService.myIdentityInfo.value()?.id
  );

  readonly writerBriefProfileResource = httpResource<ProfileBrief>(() => {
    if (this.isMine() && this.profileService.myProfileInfo.value()) {
      return undefined;
    }
    else {
      return this.commentInfoResource.value()?.writerId ?
        {
          url: this.profileService.GetProfileBrief_Url,
          params: {
            'userId': this.commentInfoResource.value()!.writerId,
          },
        }
        : undefined
    }
  });
  readonly writerProfileBrief = computed(() => {
    if (this.isMine() && this.profileService.myProfileInfo.value()) {
      return this.profileService.getBrief(this.profileService.myProfileInfo.value()!);
    }
    else {
      return this.writerBriefProfileResource.value();
    }
  });
  readonly writerAvatarUrl = computed(() =>
    this.profileService.getAvatarUrl(this.writerProfileBrief())
  );

  readonly writerUsernameResource = httpResource<{ username: string }>(() => {
    if (this.isMine() && this.identityService.myIdentityInfo.value()) {
      return undefined;
    }
    else {
      return this.commentInfoResource.value()?.writerId ?
        this.identityService.GetUsername_Url + this.commentInfoResource.value()!.writerId
        : undefined
    }
  });
  readonly writerUserName = computed(() => {
    if (this.isMine() && this.identityService.myIdentityInfo.value()) {
      return this.identityService.myIdentityInfo.value()!.userName;
    }
    else {
      return this.writerUsernameResource.value()?.username;
    }
  });

  readonly displayWaitSpinner = signal(false);

  readonly isSubmitting = signal(false);

  constructor() { }

  deleteComment() {
    if (!this.isMine() || !this.docPageSharedService.docId()) return;
    this.dialog.open<ConfirmOperation, ConfirmOperationDataModel, ConfirmOperationResultModel>(
      ConfirmOperation, {
      data: {
        operation: "delete",
        itemType: "this comment",
        itemName: this.commentInfoResource.value()?.text.substring(0, 64),
      }
    }
    ).afterClosed().subscribe(result => {
      if (result?.confirmed) {
        this.displayWaitSpinner.set(true);
        this.reviewService.deleteComment(this.commentId(), this.docPageSharedService.docId()!).subscribe({
          next: (res) => {
            if (res.success) {
              this.deleted.emit();
            }
          },
        });
      }
    });
  }

  togglePinComment() {
    if (this.commentInfo() && this.isMine() && !this.isSubmitting()) {
      this.isSubmitting.set(true);
      if (this.isPinned()) {
        this.reviewService.unPinComment(this.commentId()).subscribe({
          next: res => {
            if (res.success) {
              this.isPinned.set(false);
            }
            this.isSubmitting.set(false);
          },
          error: err => {
            this.isSubmitting.set(false);
          }
        });
      }
      else {
        this.reviewService.pinComment(this.commentId()).subscribe({
          next: res => {
            if (res.success) {
              this.isPinned.set(true);
            }
            this.isSubmitting.set(false);
          },
          error: err => {
            this.isSubmitting.set(false);
          }
        });
      }
    }
  }


}

interface CommentInfo {
  parentReviewId: string;
  text: string;
  createdAt: Date;
  writerId: string;
  isPinned: boolean;
  reviewId: string;
}


