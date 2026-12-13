import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ElementInfoModel, FileElementTypes } from './element-card/element-card';
import { catchError, concatMap, from, last, map, Observable, of, range, tap } from 'rxjs';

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
        if (elmntInfo._id.startsWith("template-")) {
            if (elmntInfo.type === "img" && elmntInfo.file) {
                const reader = new FileReader(); // Create a FileReader instance
                // Load the image as a Data URL
                reader.onload = (e) => {
                    elmntInfo.value = (e.target!.result as string);
                };
                reader.readAsDataURL(elmntInfo.file); // Read the file as a Data URL
            }
            return elmntInfo.value;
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
            return this.httpClient.post<{ _id: string, value?: string }>(
                "/api/Element/SubmitNewElement", formData
            ).pipe(
                map(res => {
                    elmntInfo._id = res._id;// valid id
                    if (res.value) {
                        elmntInfo.value = res.value;// valid file name if type is file
                    }
                    return elmntInfo;
                }),
                concatMap(newElementInfo => {
                    return this.submitFile(newElementInfo, elmntInfo.file!);
                }),
            );
        }
        else {
            formData.append('value', elmntInfo.value);

            return this.httpClient.post<{ _id: string }>(
                "/api/Element/SubmitNewElement", formData
            ).pipe(
                map(res => {
                    elmntInfo._id = res._id;// valid id
                    elmntInfo.status = { completed: true };
                    return elmntInfo;
                }),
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
                        newElementInfo.status = { ...res, totalChunks: totalChunks };
                        //return new ElementInfoModel(newElementInfo);
                        return newElementInfo;
                    }),
                );
            })
        );
    }

    submitElementChanges(changes: Element_ChangesModel) {
        const formData = new FormData();

        formData.append("elementId", changes._id);

        if (changes.order) {
            formData.append("order", changes.order.toString());
        }
        if (changes.title) {
            formData.append("title", changes.title);
        }
        if (changes.value) {
            formData.append("value", changes.value);
        }

        return this.httpClient.post(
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

export interface Element_ChangesModel {
    _id: string,
    value?: string,
    order?: number,
    title?: string,
}
