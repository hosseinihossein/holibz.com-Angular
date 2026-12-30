import { Component, computed, ElementRef, inject, input, linkedSignal, signal, viewChild } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ReviewService } from './review-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { httpResource } from '@angular/common/http';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatTooltip } from '@angular/material/tooltip';
import { ReviewComment } from './review-comment/review-comment';
import { WaitSpinner } from '../shared/components/wait-spinner/wait-spinner';
import { IdentityService } from '../identity/identity-service';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { form, FormField, maxLength, required } from '@angular/forms/signals';
import { DocumentPageSharedService } from '../document/document-page/document-page-shared-service';

@Component({
  imports: [MatIcon, MatIconButton, MatToolbar, MatButtonToggleGroup, MatButtonToggle, MatTooltip,
    ReviewComment, WaitSpinner, MatButton, MatFormField, MatLabel, MatInput, MatSuffix, FormField,

  ],
  selector: 'app-review',
  styleUrl: './review.css',
  templateUrl: './review.html',
})
export class Review {
  readonly enableBorder = input(false);
  readonly reviewId = input.required<string>();
  readonly Likes = input(false);
  readonly Thumbs = input(false);
  readonly StarRate = input(false);
  readonly Comment = input<"Comment" | "Reply" | null>(null);

  readonly reviewService = inject(ReviewService);
  readonly identityService = inject(IdentityService);
  //readonly dialog = inject(MatDialog);
  //readonly activatedRoute = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);
  readonly docPageSharedService = inject(DocumentPageSharedService);

  readonly displayWaitSpinner = signal(false);

  readonly formatter = new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2, // Keeps up to 2 decimal places when needed
  });

  readonly reviewResource = httpResource<Review_InfoModel>(() =>
    this.reviewId() ?
      {
        url: this.reviewService.GetReviewInfo_Url,
        params: {
          'reviewId': this.reviewId(),
        },
      } :
      undefined
  );

  readonly numberOfLikes = linkedSignal(() => this.reviewResource.value()?.numberOfLikes);
  readonly iLiked = linkedSignal(() => this.reviewResource.value()?.iLiked ?? false);
  readonly togglingLike = signal(false);

  readonly numberOfThumbUps = linkedSignal(() => this.reviewResource.value()?.numberOfThumbUps);
  readonly iThumbUp = linkedSignal(() => this.reviewResource.value()?.iThumbUp ?? false);

  readonly numberOfThumbDowns = linkedSignal(() => this.reviewResource.value()?.numberOfThumbDowns);
  readonly iThumbDown = linkedSignal(() => this.reviewResource.value()?.iThumbUp ?? false);

  readonly thumbsToggleValue = signal<string[]>([]);

  readonly starRate = linkedSignal(() => this.reviewResource.value()?.starRate);
  readonly averageRate = computed(() =>
    this.starRate()?.rateSum && this.starRate()?.numberOfRates ?
      (
        this.reviewResource.value()!.starRate!.rateSum! /
        this.reviewResource.value()!.starRate!.numberOfRates!
      )
      : 0
  );
  readonly numberOfFilledStars = computed(() => Math.floor(this.averageRate()));
  readonly filledStars = computed(() =>
    Array.from({ length: this.numberOfFilledStars() }, (_, index) => index + 1)
  );
  readonly hasHalfStar = computed(() =>
    this.starRate()?.rateSum &&
      this.reviewResource.value()!.starRate!.rateSum! > this.numberOfFilledStars() ?
      true : false
  );
  readonly numberOfEmptyStars = computed(() =>
    5 - (this.numberOfFilledStars() + (this.hasHalfStar() ? 1 : 0))
  );
  readonly emptyStars = computed(() =>
    Array.from(
      { length: this.numberOfEmptyStars() },
      (_, index) => index + 1 + (this.numberOfFilledStars() + (this.hasHalfStar() ? 1 : 0))
    )
  );

  readonly numberOfComments = linkedSignal(() => this.reviewResource.value()?.numberOfComments);
  readonly commentIds = signal<string[]>([]);

  readonly commentBox = viewChild.required<ElementRef<HTMLDivElement>>("commentBox");
  readonly commentBoxIsOpen = signal(false);
  readonly commentListIsOpen = signal(false);
  readonly commentModel = signal<{ commentText: string }>({
    commentText: "",
  });
  readonly commentForm = form(this.commentModel, (schemaPath) => {
    maxLength(schemaPath.commentText, 2000, { message: "Comment cannot be more than 2000 characters." });
  });

  readonly isSubmitting = signal(false);

  constructor() {
    this.identityService.getAntiForgeryToken.reload();
  }

  changeHeightOfCommentBox() {
    if (this.commentBox().nativeElement.clientHeight > 0) {
      this.commentBox().nativeElement.style.transition = "none";
    }
    this.commentBox().nativeElement.style.height = "0px";
    this.commentBox().nativeElement.style.height = this.commentBox().nativeElement.scrollHeight + "px";
  }

  numberOfLikedClick(event: Event) {
    console.log("number of likes cliked!");
  }
  numberOfThumbUpsClick(event: Event) {
    console.log("number of thumbs up cliked!");
  }
  numberOfThumbDownsClick(event: Event) {
    console.log("number of thumbs down cliked!");
  }

  onLikeClick() {
    if (this.identityService.isAuthenticated()) {
      if (this.reviewResource.value() && !this.isSubmitting()) {
        this.iLiked.update(v => !v);
        this.isSubmitting.set(true);
        if (this.iLiked()) {
          this.reviewService.addLike(this.reviewId()).subscribe({
            next: res => {
              if (res.numberOfLikes) {
                this.numberOfLikes.set(res.numberOfLikes);
              }
              this.isSubmitting.set(false);
            },
            error: err => {
              this.iLiked.update(v => !v);
              this.isSubmitting.set(false);
              throw (err);
            }
          });
        }
        else {
          this.reviewService.removeLike(this.reviewId()).subscribe({
            next: res => {
              if (res.numberOfLikes) {
                this.numberOfLikes.set(res.numberOfLikes);
              }
              this.isSubmitting.set(false);
            },
            error: err => {
              this.iLiked.update(v => !v);
              this.isSubmitting.set(false);
              throw (err);
            }
          });
        }
      }
    }
    else {
      this.snackBar.open("Please login", "Ok", { duration: 3000 });
    }
  }

  onThumbUpClick() {
    if (this.identityService.isAuthenticated()) {
      if (this.reviewResource.value() && !this.isSubmitting()) {
        this.iThumbUp.update(v => !v);
        this.iThumbDown.set(false);
        this.isSubmitting.set(true);
        if (this.iThumbUp()) {
          this.thumbsToggleValue.set(["up"]);
          this.reviewService.addThumbUp(this.reviewId()).subscribe({
            next: res => {
              if (res.numberOfThumbUps) {
                this.numberOfThumbUps.set(res.numberOfThumbUps);
              }
              this.isSubmitting.set(false);
            },
            error: (err) => {
              this.isSubmitting.set(false);
              throw (err);
            }
          });
        }
        else {
          this.thumbsToggleValue.set([]);
          this.reviewService.removeThumb(this.reviewId()).subscribe({
            next: () => { this.isSubmitting.set(false) },
            error: (err) => {
              this.isSubmitting.set(false);
              throw (err);
            }
          });
        }
      }
    }
    else {
      this.snackBar.open("Please login", "Ok", { duration: 3000 });
    }
  }
  onThumbDownClick() {
    if (this.identityService.isAuthenticated()) {
      if (this.reviewResource.value() && !this.isSubmitting()) {
        this.iThumbUp.update(v => !v);
        this.iThumbDown.set(false);
        this.isSubmitting.set(true);
        if (this.iThumbDown()) {
          this.thumbsToggleValue.set(["down"]);
          this.reviewService.addThumbDown(this.reviewId()).subscribe({
            next: res => {
              if (res.numberOfThumbDowns) {
                this.numberOfThumbDowns.set(res.numberOfThumbDowns);
              }
              this.isSubmitting.set(false);
            },
            error: err => {
              this.isSubmitting.set(false);
              throw (err);
            }
          });
        }
        else {
          this.thumbsToggleValue.set([]);
          this.reviewService.removeThumb(this.reviewId()).subscribe({
            next: () => { this.isSubmitting.set(false) },
            error: (err) => {
              this.isSubmitting.set(false);
              throw (err);
            }
          });
        }
      }
    }
    else {
      this.snackBar.open("Please login", "Ok", { duration: 3000 });
    }
  }

  submitStarRate(rate: number) {
    if (this.identityService.isAuthenticated()) {
      if (this.reviewResource.value() && !this.isSubmitting()) {
        if (!this.starRate()) {
          this.starRate.set({ myRate: rate, numberOfRates: 1, rateSum: rate });
        }
        else {
          this.starRate.update((v) => ({ ...v, myRate: rate }));
        }
        this.isSubmitting.set(true);
        this.reviewService.submitStarRate(this.reviewId(), rate).subscribe({
          next: res => {
            if (res) {
              this.starRate.update((v) => ({ ...v, ...res }));
            }
            this.isSubmitting.set(false);
          },
          error: err => {
            this.isSubmitting.set(false);
            throw (err);
          }
        });
      }
    }
    else {
      this.snackBar.open("Please login", "Ok", { duration: 3000 });
    }
  }

  displayComments(skip?: number) {
    if (this.reviewId()) {
      if (this.commentListIsOpen()) {
        this.commentListIsOpen.update(v => !v);
        this.commentIds.set([]);
      }
      else {
        this.displayWaitSpinner.set(true);
        this.reviewService.getCommentIds(this.reviewId(), 10, skip).subscribe({
          next: (res) => {
            if (res) {
              this.commentIds.update(v => {
                let newIds = res.commentIds.filter(id => !v.includes(id));
                return [...v, ...newIds];
              });
              this.numberOfComments.set(res.numberOfComments);
              this.displayWaitSpinner.set(false);
            }
          },
        });
      }
    }
  }
  onAddComment() {
    this.commentBoxIsOpen.update(v => !v);
    if (this.commentBoxIsOpen()) {
      this.changeHeightOfCommentBox();
    }
    else {
      this.commentBox().nativeElement.style.transition = "all 250ms";
      this.commentBox().nativeElement.style.height = "0px";
    }
  }
  onDeleteComment(commentId: string) {
    this.commentIds.update(v => v.filter(id => id !== commentId));
  }
  sendComment() {
    if (this.commentForm.commentText().valid()) {
      const commentText = this.commentForm.commentText().value().trim();
      if (!commentText || this.isSubmitting() || !this.docPageSharedService.docId()) {
        return;
      }
      this.isSubmitting.set(true);
      this.reviewService.submitComment(this.reviewId(), this.docPageSharedService.docId()!, this.commentForm.commentText().value()).subscribe({
        next: res => {
          if (res.success) {
            this.commentIds.update(v => [res.commentId, ...v]);
            this.numberOfComments.update(v => v ? ++v : 1);
            this.commentForm.commentText().value.set("");
          }
          this.isSubmitting.set(false);
        },
        error: (err) => {
          this.isSubmitting.set(false);
          throw (err);
        }
      });
    }
  }

}

interface Review_InfoModel {
  numberOfLikes?: number;
  iLiked?: boolean;

  numberOfThumbUps?: number;
  iThumbUp?: boolean;

  numberOfThumbDowns?: number;
  iThumbDown?: boolean;

  starRate?: {
    rateSum?: number;
    numberOfRates?: number;
    myRate?: number;
  };

  numberOfComments?: number;
}
