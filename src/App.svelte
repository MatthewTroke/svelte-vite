<script lang="ts">
  import "./app.css";
  import { goto, Router, type RouteConfig } from "@mateothegreat/svelte5-router";
  import { routes } from "./routes/routes";
  import { route } from "@mateothegreat/svelte5-router";
  import Button from "$lib/components/ui/button/button.svelte";
</script>

<nav>
  <ul>
      <li>
        <Button onclick={() => goto("/home")}>/</Button>
      </li>
      <li>
        <Button onclick={() => goto("/login")}>/login</Button>
      </li>
      <li>
          <Button onclick={() => goto("/dashboard")}>/dashboard</Button>
      </li>
      <li>
        <Button onclick={() => goto("/auth/callback")}>/auth/callback</Button>
      </li>
  </ul>
</nav>

<Router {routes} />
