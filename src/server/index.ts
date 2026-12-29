import type { PluginContext, UnloadPluginContext } from "@sharkord/plugin-sdk";

const onLoad = async (ctx: PluginContext) => {
  // The decoration layer is purely client-side. Enabling plugin UI makes the
  // client bundle available to all users who have USE_PLUGINS permission.
  ctx.ui.enable();
  ctx.logger.log("Christmas Decorations enabled");
};

const onUnload = async (ctx: UnloadPluginContext) => {
  ctx.logger.log("Christmas Decorations disabled");
};

export { onLoad, onUnload };
