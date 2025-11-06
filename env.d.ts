// env.d.ts
/// <reference types="vite/client" />
/// <reference types="unplugin-vue-router/client" />

interface ImportMetaEnv {
  VITE_API_URL: string;
  VITE_API_KEY: string;
}

interface ImportMeta {
  env: ImportMetaEnv;
}