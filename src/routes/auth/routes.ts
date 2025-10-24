import { type RouteConfig } from "@mateothegreat/svelte5-router";
import Callback from "./Callback.svelte";

export const routes: RouteConfig[] = [
    {
        path: "/callback",
        component: Callback,
    }
]
