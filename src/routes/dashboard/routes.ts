import { type RouteConfig } from "@mateothegreat/svelte5-router";
import Dashboard from "./Dashboard.svelte";
import { requireAuth } from "@/lib/route-hooks.svelte";

export const routes: RouteConfig[] = [
    {
        path: "",
        component: Dashboard,
        hooks: {
            pre: requireAuth
        }
    }
]