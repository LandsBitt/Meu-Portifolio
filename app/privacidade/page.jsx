export const metadata = {
  title: "Política de Privacidade e Termos",
  description:
    "Informações sobre privacidade, termos de uso e contato do portfólio.",
};

export default function PrivacyPage() {
  return (
    <section className="legal">
      <h1>Política de Privacidade</h1>
      <p>
        Este portfólio coleta apenas os dados que você envia no formulário de
        contato: nome, e-mail, telefone (opcional), assunto e mensagem. Esses
        dados são usados exclusivamente para responder seu contato.
      </p>
      <p>
        Os envios são processados no servidor e encaminhados para um canal
        privado no Discord por meio de webhook. Não armazenamos essas
        informações em banco de dados próprio.
      </p>
      <p>
        Usamos o reCAPTCHA v2 (Google) para proteger o formulário contra spam.
        O reCAPTCHA pode coletar informações técnicas como IP e navegador. Saiba
        mais na{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Política de Privacidade do Google
        </a>
        .
      </p>

      <h2>Termos de Uso</h2>
      <p>
        Este site é apresentado para fins informativos e de contato
        profissional. Você concorda em usar o formulário de forma legítima, sem
        enviar spam, conteúdo ilegal ou ofensivo.
      </p>

      <h2>Contato</h2>
      <p>
        Se você tiver dúvidas sobre privacidade ou quiser solicitar a exclusão
        de uma mensagem enviada, entre em contato:
      </p>
      <ul>
        <li>
          E-mail:{" "}
          <a href="mailto:lands.bitt@gmail.com">lands.bitt@gmail.com</a>
        </li>
        <li>
          Telefone/WhatsApp:{" "}
          <a href="tel:+5512997864956">+55 12 99786-4956</a>
        </li>
      </ul>
    </section>
  );
}
