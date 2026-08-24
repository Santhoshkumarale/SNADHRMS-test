/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STORYBLOK_ACCESS_TOKEN: string
  readonly VITE_STORYBLOK_REGION: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
