import { HttpClient, HttpParams, httpResource } from '@angular/common/http';
import { effect, inject, Service } from '@angular/core';
import { IdentityService } from '../../identity/identity-service';
import { ProfileBrief, UserProfileInfo } from './profile';
import { tap } from 'rxjs';

@Service()
export class ProfileService {
  private readonly httpClient = inject(HttpClient);
  private readonly identityService = inject(IdentityService);

  readonly GetProfileInfo_Url = "/api/UserProfile/GetProfileInfo?userId=";
  readonly GetProfileBrief_Url = "/api/UserProfile/GetProfileBrief";
  //readonly GetAvatarUrl_Url = "/api/UserProfile/GetAvatarUrl?userId=";

  readonly myProfileInfo = httpResource<UserProfileInfo>(() =>
    this.identityService.isAuthenticated() ?
      `${this.GetProfileInfo_Url}${this.identityService.myIdentityInfo.value()?.id}` :
      undefined
  );

  constructor() { }

  getAvatarUrl(profileInfo?: { _id: string, hasImage?: boolean, imageVersion?: number, avatarUrl?: string }) {
    if (!profileInfo) {
      return null;
    }
    if (profileInfo.hasImage) {
      return `/api/Storage/GetUserImage?userId=${profileInfo._id}&v=${profileInfo.imageVersion}`;
    }
    if (profileInfo.avatarUrl) {
      return profileInfo.avatarUrl;
    }
    return null;
  }

  getBrief(profileInfo: UserProfileInfo): ProfileBrief {
    return {
      _id: profileInfo._id,
      avatarUrl: profileInfo.avatarUrl,
      hasImage: profileInfo.hasImage,
      imageVersion: profileInfo.imageVersion,
    };
  }

  saveUserAvatar(image: File) {
    const formData = new FormData();
    formData.append('userImageFile', image);
    return this.httpClient.post<{ success: boolean }>(
      "/api/Storage/SubmitUserImage", formData
    ).pipe(
      tap({
        next: res => {
          if (res && res.success) {
            this.myProfileInfo.reload();
          }
        }
      })
    );
  }

  deleteUserAvatar() {
    return this.httpClient.delete<{ success: boolean }>(
      "/api/Storage/DeleteUserImage"
    ).pipe(
      tap({
        next: res => {
          if (res && res.success) {
            this.myProfileInfo.reload();
          }
        }
      })
    );
  }

  changeName(name: string) {
    let httpParams = new HttpParams().set("name", name);
    return this.httpClient.post<{ success: boolean }>(
      `/api/UserProfile/SubmitProfileName`, httpParams
    ).pipe(
      tap({
        next: res => {
          if (res && res.success) {
            this.myProfileInfo.reload();
          }
        }
      })
    );
  }

  changeDescription(description: string) {
    let httpParams = new HttpParams().set("description", description);
    return this.httpClient.post<{ success: boolean }>(
      `/api/UserProfile/SubmitDescription`, httpParams
    ).pipe(
      tap({
        next: res => {
          if (res && res.success) {
            this.myProfileInfo.reload();
          }
        }
      })
    );
  }

}

