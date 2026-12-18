import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { IdentityService } from "../identity/identity-service";

export const adminGaurd: CanActivateFn = (route, state) => {
    const identityService = inject(IdentityService);
    const router = inject(Router);
    if (identityService.isAuthenticated() && identityService.myIdentityInfo.value()?.roles.includes("Admin")) {
        return true;
    }
    return router.createUrlTree(["/Identity/AccessDenied"]/*, { queryParams: { ReturnUrl: state.url } }*/);
};