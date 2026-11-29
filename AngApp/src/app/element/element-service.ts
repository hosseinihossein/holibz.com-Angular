import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ElementInfoModel } from './element-card/element-card';

@Service()
export class ElementService {
    private readonly httpClient = inject(HttpClient);

    readonly GetElementInfoModelsOfDoc_Url = "/api/Element/GetElementInfoModelsOfDoc?docId="
    readonly GetElementInfo_Url = "/api/Element/GetElementInfo?elementId=";

    constructor() { }

    getElementInfo(elmntId: string) {
        const httpParams = new HttpParams().append('elementId', elmntId);
        return this.httpClient.get<ElementInfoModel>(
            "/api/Element/GetElementInfo", { params: httpParams }
        );
    }

    submitNewElement(elmntInfo: ElementInfoModel) {
        return this.httpClient.post<ElementInfoModel>("", elmntInfo);
    }
    submitElementChanges(elmntInfo: ElementInfoModel) {
        return this.httpClient.post<ElementInfoModel>("", elmntInfo);
    }

    deleteElement(elmntId: string) {
        const httpParams = new HttpParams().append('elementId', elmntId);
        return this.httpClient.delete<{ success: boolean }>(
            "/api/Element/DeleteElement", { params: httpParams }
        );
    }
}
