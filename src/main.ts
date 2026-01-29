import Aurelia, { LoggerConfiguration } from "aurelia";

import { RouterConfiguration } from "@aurelia/router";
import { MyApp } from "./my-app";

await Aurelia.register(RouterConfiguration.customize())
  .register(LoggerConfiguration.create())
  .app(MyApp)
  .start();
