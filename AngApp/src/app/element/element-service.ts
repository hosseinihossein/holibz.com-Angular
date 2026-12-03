import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ElementInfoModel } from './element-card/element-card';
import { catchError, concatMap, from, last, map, Observable, of, range } from 'rxjs';

@Service()
export class ElementService {
    private readonly httpClient = inject(HttpClient);

    // 1 MB per chunk (safe for default Kestrel/NGINX limits)
    private readonly CHUNK_SIZE = 1 * 1024 * 1024;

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
        //let fileChunks$: Observable<{ completed: boolean; chunkIndex?: number; fileName?: string; }> | null = null;
        formData.append("parentDocumentId", elmntInfo.parentDocumentId);
        formData.append("order", elmntInfo.order.toString());
        formData.append("type", elmntInfo.type);

        if (elmntInfo.title) {
            formData.append("title", elmntInfo.title);
        }

        if (elmntInfo.file) {
            return this.httpClient.post<ElementInfoModel>(
                "/api/Element/SubmitNewElement", formData
            ).pipe(
                concatMap(newElementInfo => {
                    return this.submitFile(newElementInfo, elmntInfo.file!);
                }),
            );



            /*const fileChunks$ = this.submitFile(elmntInfo.file);

            return fileChunks$.pipe(
                concatMap(fileRes => {
                    if (fileRes.completed && fileRes.fileUrl) {

                        formData.append("value", fileRes.fileUrl);

                        return this.httpClient.post<ElementInfoModel>(
                            "/api/Element/SubmitNewElement", formData
                        );
                    }
                    else {
                        elmntInfo.fileUploadStatus = fileRes;
                        return of(elmntInfo);
                    }
                }),
            );*/
        }
        else {
            formData.append('value', elmntInfo.value);

            return this.httpClient.post<ElementInfoModel>(
                "/api/Element/SubmitNewElement", formData
            );
        }
    }
    private submitFile(elementInfo: ElementInfoModel, file: File) {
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
                formData.append('elementId', elementInfo.id);
                formData.append('fileUrl', elementInfo.value);
                formData.append('chunkIndex', chunkIndex.toString());
                formData.append('totalChunks', totalChunks.toString());

                return this.httpClient.post<{
                    completed: boolean,
                    chunkIndex?: number,
                }>(
                    "/api/Elements/SubmitFile", formData
                ).pipe(
                    map((res) => {
                        elementInfo.fileUploadStatus = { ...res, totalChunks: totalChunks };
                        return new ElementInfoModel(elementInfo);
                    }),
                );
            })
        );
    }

    submitElementChanges(clientInfo: ElementInfoModel, serverInfo: ElementInfoModel) {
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
            "/api/Element/SubmitChanges", formData
        );
    }

    deleteElement(elmntId: string) {
        const httpParams = new HttpParams().append('elementId', elmntId);
        return this.httpClient.delete<{ success: boolean }>(
            "/api/Element/Delete", { params: httpParams }
        );
    }
}
