/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Email de contato exibido no rodapé das páginas públicas. */
  readonly VITE_CONTACT_EMAIL?: string;
  /** CNPJ exibido no rodapé das páginas públicas. */
  readonly VITE_CNPJ?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
