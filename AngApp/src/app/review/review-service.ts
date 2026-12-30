import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { debounce, debounceTime, exhaustAll, exhaustMap, of } from 'rxjs';

@Service()
export class ReviewService {
    readonly httpClient = inject(HttpClient);

    readonly GetReviewInfo_Url = "/api/Review/GetReviewInfo";
    readonly GetCommentInfo_Url = "/api/Review/GetCommentInfo";

    constructor() { }

    addLike(reviewId: string) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId);
        return this.httpClient.post<{ numberOfLikes: number }>(
            "/api/Review/AddLike", null, { params: httpParams }
        );
    }
    removeLike(reviewId: string) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId);
        return this.httpClient.post<{ numberOfLikes: number }>(
            "/api/Review/RemoveLike", null, { params: httpParams }
        );
    }

    addThumbUp(reviewId: string) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId);
        return this.httpClient.post<{ numberOfThumbUps: number }>(
            "/api/Review/AddThumbUp", null, { params: httpParams }
        );
    }
    addThumbDown(reviewId: string) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId);
        return this.httpClient.post<{ numberOfThumbDowns: number }>(
            "/api/Review/AddThumbDown", null, { params: httpParams }
        );
    }
    removeThumb(reviewId: string) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId);
        return this.httpClient.post(
            "/api/Review/RemoveThumb", null, { params: httpParams }
        );
    }

    submitStarRate(reviewId: string, rate: number) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId)
            .set('rate', rate);
        return this.httpClient.post<{ rateSum: number, numberOfRates: number }>(
            "/api/Review/SubmitStarRate", null, { params: httpParams }
        );
    }

    getCommentIds(reviewId: string, take: number = 10, skip: number = 0) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId)
            .set('take', take)
            .set('skip', skip);
        return this.httpClient.get<{ commentIds: string[], numberOfComments: number }>(
            "/api/Review/GetCommentIdsOfReview", { params: httpParams }
        );
    }

    deleteComment(commentId: string, mainDocId: string) {
        let httpParams = new HttpParams()
            .set('commentId', commentId)
            .set('mainDocId', mainDocId);
        return this.httpClient.delete<{ success: boolean }>(
            "/api/Review/DeleteComment", { params: httpParams }
        );
    }

    submitComment(reviewId: string, mainDocId: string, commentText: string) {
        let httpParams = new HttpParams()
            .set('reviewId', reviewId)
            .set('commentText', commentText)
            .set('mainDocId', mainDocId);
        return this.httpClient.post<{ success: boolean, commentId: string }>(
            "/api/Review/SubmitComment", httpParams
        );
    }

    pinComment(commentId: string) {
        let httpParams = new HttpParams()
            .set('commentId', commentId);
        return this.httpClient.post<{ success: boolean }>(
            "/api/Review/PinComment", null, { params: httpParams }
        );
    }
    unPinComment(commentId: string) {
        let httpParams = new HttpParams()
            .set('commentId', commentId);
        return this.httpClient.post<{ success: boolean }>(
            "/api/Review/UnPinComment", null, { params: httpParams }
        );
    }
}
