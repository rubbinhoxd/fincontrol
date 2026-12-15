/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Email de contato exibido no rodapé das páginas públicas. */
  readonly VITE_CONTACT_EMAIL?: string;
  /** CNPJ exibido no rodapé das páginas públicas. */
  readonly VITE_CNPJ?: string;
  /** Razão social exibida no rodapé das páginas públicas. */
  readonly VITE_LEGAL_NAME?: string;
  /** Endereço completo exibido no rodapé das páginas públicas. */
  readonly VITE_CONTACT_ADDRESS?: string;
  /** Telefone (formato visual, ex.: "(88) 98876-6300") exibido no rodapé. */
  readonly VITE_CONTACT_PHONE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
