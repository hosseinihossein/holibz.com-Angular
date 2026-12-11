import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ElementInfoModel, FileElementTypes } from './element-card/element-card';
import { catchError, concatMap, from, last, map, Observable, of, range } from 'rxjs';

@Service()
export class ElementService {
    private readonly httpClient = inject(HttpClient);

    // 1 MB per chunk (safe for default Kestrel/NGINX limits)
    private readonly CHUNK_SIZE = 1 * 1024 * 1024;

    readonly GetElementInfoModelsOfDoc_Url = "/api/Element/GetElementInfoModelsOfDoc?docId="
    readonly GetElementInfo_Url = "/api/Element/GetElementInfo?elementId=";

    constructor() { }

    getElementFileUrl(elmntInfo?: ElementInfoModel) {
        if (!elmntInfo) {
            return null;
        }
        if (FileElementTypes.includes(elmntInfo.type)) {
            return `/api/Storage/GetElementFile?userId=${elmntInfo.ownerId}&elementId=${elmntInfo._id}&fileName=${elmntInfo.value}`;
        }
        return null;
    }

    getElementInfo(elmntId: string) {
        const httpParams = new HttpParams().append('elementId', elmntId);
        return this.httpClient.get<ElementInfoModel>(
            "/api/Element/GetElementInfo", { params: httpParams }
        ).pipe(
            map((data) => new ElementInfoModel(data))
        );
    }

    submitNewElement(elmntInfo: ElementInfoModel) {
        //console.log("submitting new element: " + JSON.stringify(elmntInfo));
        const formData = new FormData();
        formData.append("parentDocumentId", elmntInfo.parentDocumentId);
        formData.append("order", elmntInfo.order.toString());
        formData.append("type", elmntInfo.type);

        if (elmntInfo.title) {
            formData.append("title", elmntInfo.title);
        }

        if (elmntInfo.file) {
            formData.append("value", elmntInfo.file.name);
            return this.httpClient.post<ElementInfoModel>(
                "/api/Element/SubmitNewElement", formData
            ).pipe(
                concatMap(newElementInfo => {
                    return this.submitFile(newElementInfo, elmntInfo.file!);
                }),
            );
        }
        else {
            formData.append('value', elmntInfo.value);

            return this.httpClient.post<ElementInfoModel>(
                "/api/Element/SubmitNewElement", formData
            ).pipe(
                map((res) => {
                    res.fileUploadStatus = { completed: true };
                    return res;
                })
            );
        }
    }
    private submitFile(newElementInfo: ElementInfoModel, file: File) {
        const totalChunks = Math.ceil(file.size / this.CHUNK_SIZE);
        //const uploadId = crypto.randomUUID(); // Unique ID to group chunks on the server

        return range(0, totalChunks).pipe(
            concatMap(chunkIndex => {
                const start = chunkIndex * this.CHUNK_SIZE;
                const end = Math.min(start + this.CHUNK_SIZE, file.size);

                // Slice creates a lightweight Blob without loading the whole file into RAM
                const chunkBlob = file.slice(start, end);

                const formData = new FormData();
                formData.append('chunkBlob', chunkBlob);
                formData.append('elementId', newElementInfo._id);
                formData.append('fileName', newElementInfo.value);
                formData.append('chunkIndex', chunkIndex.toString());
                formData.append('totalChunks', totalChunks.toString());

                return this.httpClient.post<{
                    completed: boolean,
                    chunkIndex?: number,
                    size?: number,
                }>(
                    "/api/Storage/SubmitElementFile", formData
                ).pipe(
                    map((res) => {
                        newElementInfo.fileUploadStatus = { ...res, totalChunks: totalChunks };
                        return new ElementInfoModel(newElementInfo);
                    }),
                );
            })
        );
    }

    submitElementChanges(clientInfo: ElementInfoModel, serverInfo: ElementInfoModel) {
        const formData = new FormData();

        formData.append("elementId", clientInfo._id);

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
            "/api/Element/SubmitChanges", formData
        ).pipe(
            map((res) => {
                res.fileUploadStatus = { completed: true };
                return res;
            })
        );
    }

    deleteElement(elmntId: string) {
        const httpParams = new HttpParams().append('elementId', elmntId);
        return this.httpClient.delete<{ success: boolean }>(
            "/api/Element/Delete", { params: httpParams }
        );
    }
}

interface NewElement_FormModel {
    parentDocumentId: string;
    type: string;
    order: number;
    title: string;
    value: string;
}
