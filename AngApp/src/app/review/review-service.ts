import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ReviewService {
    readonly httpClient = inject(HttpClient);

    readonly GetReviewInfo_Url = "/api/Review/GetReviewInfo";
    readonly GetCommentInfo_Url = "/api/Review/GetCommentInfo";

    constructor() { }

    getCommentIds(reviewId: string, take: number = 10) {
        let httpParams = new HttpParams();
        httpParams = httpParams.set('reviewId', reviewId);
        httpParams = httpParams.set('take', take);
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
