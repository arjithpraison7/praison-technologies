import type { ManifoldToplevel } from "manifold-3d";

// manifold-3d (WASM CSG kernel) is copied to /public/wasm at build time and
// loaded at runtime, so the bundler never has to process its Node branch.
let loading: Promise<ManifoldToplevel> | null = null;

export function loadManifold(): Promise<ManifoldToplevel> {
  if (!loading) {
    loading = (async () => {
      const url = "/wasm/manifold.js";
      const mod = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url);
      const wasm: ManifoldToplevel = await mod.default({
        locateFile: () => "/wasm/manifold.wasm",
      });
      wasm.setup();
      return wasm;
    })();
  }
  return loading;
}
