interface ImportMetaEnv {
  readonly VITE_TMDB_TOKEN: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
