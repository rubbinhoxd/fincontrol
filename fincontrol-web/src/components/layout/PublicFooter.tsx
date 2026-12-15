const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contato@savey.com.br';
const CNPJ = import.meta.env.VITE_CNPJ || '57.443.726/0001-16';
const LEGAL_NAME =
  import.meta.env.VITE_LEGAL_NAME || 'FRANCISCO RUBENS FELIX MARTINS FILHO LTDA';
const ADDRESS =
  import.meta.env.VITE_CONTACT_ADDRESS ||
  'R. José Pereira, 411, Centro, Acopiara/CE, CEP 63.560-000';
const PHONE = import.meta.env.VITE_CONTACT_PHONE || '(88) 98876-6300';

const telHref = `tel:+55${PHONE.replace(/\D/g, '')}`;

const linkStyle = {
  color: 'var(--color-mist)',
  textDecoration: 'none',
  borderBottom: '1px dotted var(--color-mist)',
  pointerEvents: 'auto' as const,
};

const sep = <span style={{ margin: '0 6px', opacity: 0.5 }}>·</span>;

/**
 * Rodapé legal exibido em todas as telas públicas (login, cadastro,
 * verificação, reset de senha, unsubscribe). Fica fixo no bottom, texto
 * discreto, e quebra em mais linhas no mobile.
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
      <div>
        Savey é um produto de {LEGAL_NAME}
        {sep}
        CNPJ {CNPJ}
      </div>
      <div>
        {ADDRESS}
        {sep}
        <a href={telHref} style={linkStyle}>{PHONE}</a>
        {sep}
        <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
