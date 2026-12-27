import { DatePipe, NgOptimizedImage, ViewportScroller } from '@angular/common';
import { Component, computed, DOCUMENT, inject, input, OnInit, output, Service, signal } from '@angular/core';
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

@Component({
  imports: [MatCardModule, RouterLink, NgOptimizedImage, MatIcon, DatePipe, MatMenu, MatMenuItem,
    MatMenuTrigger, WaitSpinner, MatIconButton],
  selector: 'app-review-comment',
  styleUrl: './review-comment.css',
  templateUrl: './review-comment.html',
})
export class ReviewComment implements OnInit {
  readonly commentId = input.required<string>();
  readonly deleted = output();

  readonly identityService = inject(IdentityService);
  readonly reviewService = inject(ReviewService);
  readonly profileService = inject(ProfileService);
  readonly viewportScroller = inject(ViewportScroller);
  readonly dialog = inject(MatDialog);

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

  readonly writerBriefResource = httpResource<ProfileBrief>(() =>
    this.commentInfoResource.value()?.writerId ?
      {
        url: this.profileService.GetProfileBrief_Url,
        params: {
          'userId': this.commentInfoResource.value()!.writerId,
        },
      }
      : undefined
  );
  readonly writerAvatarUrl = computed(() =>
    this.profileService.getAvatarUrl(this.writerBriefResource.value())
  );

  readonly isMine = computed(() =>
    this.identityService.isAuthenticated() &&
    this.commentInfoResource.value() &&
    this.commentInfoResource.value()!.writerId === this.identityService.myIdentityInfo.value()?.id
  );

  readonly displayWaitSpinner = signal(false);

  constructor() { }
  ngOnInit(): void {
    this.viewportScroller.setOffset([0, 56]);//[xOffset, yOffset]
  }

  goToElement(id: string) {
    this.viewportScroller.scrollToAnchor(id, { behavior: 'smooth' });
  }

  deleteComment() {
    if (!this.isMine()) return;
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
        this.reviewService.deleteComment(this.commentId()).subscribe({
          next: (res) => {
            if (res.success) {
              this.deleted.emit();
            }
          },
        });
      }
    });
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


