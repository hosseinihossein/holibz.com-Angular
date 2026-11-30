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
        const formData = new FormData();
        formData.append("parentDocumentId", elmntInfo.parentDocumentId);
        formData.append("order", elmntInfo.order.toString());
        formData.append("type", elmntInfo.type);

        if (elmntInfo.file) {
            formData.append("file", elmntInfo.file);
        }
        else {
            formData.append('value', elmntInfo.value);
        }

        if (elmntInfo.title) {
            formData.append("title", elmntInfo.title);
        }

        return this.httpClient.post<ElementInfoModel>(
            "/api/Element/SubmitNewElement", formData
        );
    }

    submitElementChanges(clientInfo: ElementInfoModel, serverInfo: ElementInfoModel) {
        if (clientInfo.id !== serverInfo.id) return;

        const formData = new FormData();
        formData.append("elementId", clientInfo.id);
        if (clientInfo.order !== serverInfo.order) {
            formData.append("order", clientInfo.order.toString());
        }
        if (clientInfo.title !== serverInfo.title) {
            formData.append("title", clientInfo.title ?? "");
        }
        if (clientInfo.value !== serverInfo.value) {
            formData.append("value", clientInfo.value);
        }

        return this.httpClient.post<ElementInfoModel>(
            "/api/Element/SubmitElementChanges", formData
        );
    }

    deleteElement(elmntId: string) {
        const httpParams = new HttpParams().append('elementId', elmntId);
        return this.httpClient.delete<{ success: boolean }>(
            "/api/Element/DeleteElement", { params: httpParams }
        );
    }
}
