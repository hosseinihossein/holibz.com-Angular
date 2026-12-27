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

@Component({
  imports: [MatIcon, MatIconButton, MatToolbar, MatButtonToggleGroup, MatButtonToggle, MatTooltip,
    ReviewComment, WaitSpinner, MatButton
  ],
  selector: 'app-review',
  styleUrl: './review.css',
  templateUrl: './review.html',
})
export class Review {
  readonly enableBorder = input(false);
  readonly reviewId = input.required<string>();
  //readonly reviewInfo = input.required<Review_InfoModel>();//mongodb cannot do cascade deletion
  readonly Likes = input(false);
  readonly Thumbs = input(false);
  readonly StarRate = input(false);
  readonly Comment = input<"Comment" | "Reply" | null>(null);

  readonly reviewService = inject(ReviewService);
  //readonly identityService = inject(IdentityService);
  //readonly dialog = inject(MatDialog);
  //readonly activatedRoute = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);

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

  readonly iLiked = linkedSignal(() => this.reviewResource.value()?.iLiked ?? false);
  readonly togglingLike = signal(false);

  readonly iThumbUp = linkedSignal(() => this.reviewResource.value()?.iThumbUp ?? false);
  readonly iThumbDown = linkedSignal(() => this.reviewResource.value()?.iThumbUp ?? false);
  readonly thumbsToggleValue = signal<string[]>([]);

  readonly myStarRate = linkedSignal(() => this.reviewResource.value()?.starRate?.myRate);
  readonly averageRate = computed(() =>
    this.reviewResource.value()?.starRate?.rateSum && this.reviewResource.value()?.starRate?.numberOfRates ?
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
    this.reviewResource.value()?.starRate?.rateSum &&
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

  constructor() { }

  changeHeight() {
    if (/*this.commentBoxIsOpen()*/this.commentBox().nativeElement.clientHeight > 0) {
      this.commentBox().nativeElement.style.transition = "none";
    }
    this.commentBox().nativeElement.style.height = "0px";
    this.commentBox().nativeElement.style.height = this.commentBox().nativeElement.scrollHeight + "px";
  }

  numberOfLikedClick(event: Event) {
    console.log("number of likes cliked!");
  }
  numberOfThumbsUpClick(event: Event) {
    console.log("number of thumbs up cliked!");
  }
  numberOfThumbsDownClick(event: Event) {
    console.log("number of thumbs down cliked!");
  }

  onThumbUpClick() {
    if (this.iThumbUp()) {
      this.iThumbUp.set(false);
      this.iThumbDown.set(false);
      this.thumbsToggleValue.set([]);
    }
    else {
      this.iThumbUp.set(true);
      this.iThumbDown.set(false);
      this.thumbsToggleValue.set(["up"]);
    }
  }
  onThumbDownClick() {
    if (this.iThumbDown()) {
      this.iThumbUp.set(false);
      this.iThumbDown.set(false);
      this.thumbsToggleValue.set([]);
    }
    else {
      this.iThumbUp.set(false);
      this.iThumbDown.set(true);
      this.thumbsToggleValue.set(["down"]);
    }
  }

  submitStarRate(rate: number) {
    this.myStarRate.set(rate);
  }

  displayComments(take?: number) {
    if (this.reviewId()) {
      this.displayWaitSpinner.set(true);
      this.reviewService.getCommentIds(this.reviewId(), take).subscribe({
        next: (res) => {
          if (res) {
            this.commentIds.set(res.commentIds);
            this.numberOfComments.set(res.numberOfComments);
            this.displayWaitSpinner.set(false);
          }
        },
      });
    }
    else {
      if (this.commentListIsOpen()) {
        this.commentListIsOpen.update(v => !v);
        this.commentIds.set([]);
      }
      else {
        this.commentListIsOpen.update(v => !v);
        this.numberOfComments.set(3);
        this.commentIds.set(['', '', '']);
      }
    }
  }
  onAddComment() {
    this.commentBoxIsOpen.update(v => !v);
    if (this.commentBoxIsOpen()) {
      this.changeHeight();
    }
    else {
      this.commentBox().nativeElement.style.transition = "all 250ms";
      this.commentBox().nativeElement.style.height = "0px";
    }
  }
  onDeleteComment(commentId: string) {

  }

}

interface Review_InfoModel {
  numberOfLikes?: number;
  iLiked?: boolean;

  numberOfThumbsUp?: number;
  iThumbUp?: boolean;

  numberOfThumbsDown?: number;
  iThumbDown?: boolean;

  starRate?: {
    rateSum?: number;
    numberOfRates?: number;
    myRate?: number;
  };

  numberOfComments?: number;
}
