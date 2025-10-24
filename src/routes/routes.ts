import type { RouteConfig } from "@mateothegreat/svelte5-router";
import Home from "./Home.svelte";
import DashboardRouter from "./dashboard/Router.svelte";
import Login from "./Login.svelte";
import AuthRouter from "./auth/Router.svelte";
import { requireGuest } from "@/lib/route-hooks.svelte";

export const routes: RouteConfig[] = [
    {
        path: "",
        component: Home
    },
    {
        path: "/login",
        component: Login,
        hooks: {
            pre: requireGuest
        }
    },
    {
        path: "/dashboard",
        component: DashboardRouter
    },
    {
        path: "/auth",
        component: AuthRouter
    }
]