/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional POST endpoint for the reservation form. */
  readonly VITE_RESERVATION_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
