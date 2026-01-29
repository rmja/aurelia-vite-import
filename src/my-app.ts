import { route } from "@aurelia/router";

// Needed for aurelia app compilation with "vite build"
await import("./some-page");

@route({
  routes: [
    {
      path: "",
      component: () => import("./some-page"),
    },
  ],
})
export class MyApp {}
