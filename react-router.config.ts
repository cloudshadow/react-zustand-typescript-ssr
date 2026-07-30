import type { Config } from '@react-router/dev/config';

export default {
  // D13: runtime SSR. Do NOT switch to `ssr: false` here --
  // SPA mode forbids route loaders and only runs the root loader at build time,
  // which would freeze the host shell and CMS copy to build-time defaults.
  // Use the separate StartKit-SPA template for SPA pages instead (D15).
  ssr: true,
} satisfies Config;
