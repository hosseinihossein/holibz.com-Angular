import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ReviewService {
    readonly httpClient = inject(HttpClient);

    readonly GetReviewInfo_Url = "/api/Review/GetReviewInfo";
    readonly GetCommentInfo_Url = "/api/Review/GetCommentInfo";

    constructor() { }

    submitToggleLike(reviewId: string) {
        let httpParams = new HttpParams();
        httpParams = httpParams.set('reviewId', reviewId);
        return this.httpClient.post<{ numberOfLikes: number }>(
            "/api/Review/SubmitToggleLike", null, { params: httpParams }
        );
    }
    submitToggleThumbUp(reviewId: string) {
        let httpParams = new HttpParams();
        httpParams = httpParams.set('reviewId', reviewId);
        return this.httpClient.post<{ numberOfThumbUps: number }>(
            "/api/Review/SubmitToggleThumbUp", null, { params: httpParams }
        );
    }
    submitToggleThumbDown(reviewId: string) {
        let httpParams = new HttpParams();
        httpParams = httpParams.set('reviewId', reviewId);
        return this.httpClient.post<{ numberOfThumbDowns: number }>(
            "/api/Review/SubmitToggleThumbDown", null, { params: httpParams }
        );
    }
    submitStarRate(reviewId: string, rate: number) {
        let httpParams = new HttpParams();
        httpParams = httpParams.set('reviewId', reviewId);
        httpParams = httpParams.set('rate', rate);
        return this.httpClient.post<{ rateSum: number, numberOfRates: number }>(
            "/api/Review/SubmitStarRate", null, { params: httpParams }
        );
    }

    getCommentIds(reviewId: string, take: number = 10, skip: number = 0) {
        let httpParams = new HttpParams();
        httpParams = httpParams.set('reviewId', reviewId);
        httpParams = httpParams.set('take', take);
        httpParams = httpParams.set('skip', skip);
        return this.httpClient.get<{ commentIds: string[], numberOfComments: number }>(
            "/api/Review/GetCommentIdsOfReview", { params: httpParams }
        );
    }

    deleteComment(commentId: string) {
        let httpParams = new HttpParams();
        httpParams = httpParams.set('commentId', commentId);
        return this.httpClient.delete<{ success: boolean }>(
            "/api/Review/DeleteComment", { params: httpParams }
        );
    }
}
