import { goto } from "@mateothegreat/svelte5-router";
import { auth } from "./auth.svelte";

/**
 * Route hook that redirects to login if user is not authenticated
 * Use this for protected routes that require authentication
 */
export const requireAuth = async (): Promise<boolean> => {
    const isLoggedIn = await auth.isLoggedIn();
    
    if (isLoggedIn) {
        return true;
    } else {
        goto("/login");
        return false;
    }
};

/**
 * Route hook that redirects to dashboard if user is already authenticated
 * Use this for public routes like login/register that shouldn't be accessible when logged in
 */
export const requireGuest = async (): Promise<boolean> => {
    const isLoggedIn = await auth.isLoggedIn();
    
    if (!isLoggedIn) {
        return true;
    } else {
        goto("/dashboard");
        return false;
    }
};

/**
 * Route hook that redirects to a specific route if user is not authenticated
 * Use this when you need custom redirect behavior
 */
export const requireAuthWithRedirect = (redirectTo: string = "/login") => {
    return async (): Promise<boolean> => {
        const isLoggedIn = auth.isLoggedIn();
        
        if (isLoggedIn) {
            return true;
        } else {
            goto(redirectTo);
            return false;
        }
    };
};

/**
 * Route hook that redirects to a specific route if user is already authenticated
 * Use this when you need custom redirect behavior for guest-only routes
 */
export const requireGuestWithRedirect = (redirectTo: string = "/dashboard") => {
    return async (): Promise<boolean> => {
        const isLoggedIn = auth.isLoggedIn();
        
        if (!isLoggedIn) {
            return true;
        } else {
            goto(redirectTo);
            return false;
        }
    };
};

/**
 * Route hook that checks if user has a specific role/permission
 * Use this for role-based access control
 */
export const requireRole = (requiredRole: string, redirectTo: string = "/dashboard") => {
    return async (): Promise<boolean> => {
        const isLoggedIn = auth.isLoggedIn();
        
        if (!isLoggedIn) {
            goto("/login");
            return false;
        }
        
        // TODO: Implement role checking when user profile is available
        // const userRole = auth.getUserRole();
        // if (userRole !== requiredRole) {
        //     goto(redirectTo);
        //     return false;
        // }
        
        return true;
    };
};

/**
 * Route hook that allows access regardless of authentication status
 * Use this for public routes that don't need any authentication checks
 */
export const allowAll = async (): Promise<boolean> => {
    return true;
};

/**
 * Route hook that waits for authentication state to be determined
 * Use this when you need to wait for auth state to load before proceeding
 */
export const waitForAuth = async (): Promise<boolean> => {
    // Wait for auth state to be determined (not loading)
    while (auth.isLoading()) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    return true;
};
