const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'fracicorubens@yahoo.com';
const CNPJ = import.meta.env.VITE_CNPJ || '57.443.726/0001-16';
const LEGAL_NAME =
  import.meta.env.VITE_LEGAL_NAME || 'FRANCISCO RUBENS FELIX MARTINS FILHO LTDA';

/**
 * Rodapé discreto exibido em todas as telas públicas (login, cadastro,
 * verificação, reset de senha, unsubscribe). Fica fixo no bottom pra não
 * atrapalhar o conteúdo central e quebra em várias linhas no mobile.
 */
export default function PublicFooter() {
  return (
    <footer
      style={{
        position: 'fixed',
        bottom: 12,
        left: 0,
        right: 0,
        textAlign: 'center',
        color: 'var(--color-mist)',
        fontSize: 11,
        fontWeight: 400,
        letterSpacing: '0.01em',
        lineHeight: 1.5,
        padding: '0 16px',
        pointerEvents: 'none',
      }}
    >
      Savey é um produto de {LEGAL_NAME}
      <span style={{ margin: '0 6px', opacity: 0.5 }}>·</span>
      CNPJ {CNPJ}
      <span style={{ margin: '0 6px', opacity: 0.5 }}>·</span>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        style={{
          color: 'var(--color-mist)',
          textDecoration: 'none',
          borderBottom: '1px dotted var(--color-mist)',
          pointerEvents: 'auto',
        }}
      >
        {CONTACT_EMAIL}
      </a>
    </footer>
  );
}
