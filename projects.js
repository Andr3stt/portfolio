/**
 * Dados do portfólio. Para incluir um projeto novo, copie um objeto
 * e ajuste os campos. status aceita: "concluido", "academico", "andamento".
 */
const SITE = {
  /** URL pública após o deploy (para Open Graph). Ex.: https://seu-usuario.github.io/portfolio */
  url: "https://playful-halva-c8802a.netlify.app",
  ogImage: "assets/og-cover.svg",
  /** Coloque o PDF na raiz com este nome ou altere o caminho */
  cvPdf: "curriculo.pdf",
  /** Link de demo ao vivo — preencha quando tiver */
  clickdeskDemo: "",
  /** Imagem de capa do ClickDesk — troque por screenshot (png/jpg) */
  clickdeskImage: "assets/clickdesk-preview.svg",
  featuredId: "clickdesk"
};

const PROJECTS = [
  {
    id: "clickdesk",
    title: "ClickDesk",
    kicker: "Gestão de chamados com apoio de IA",
    year: "2025 — atual",
    role: "Product Owner",
    status: ["academico", "andamento"],
    scope: "Time de 4 · Web, desktop e mobile · PIM IV nov/2025",
    summary:
      "Sistema multiplataforma de suporte técnico para pequenas e médias empresas. PIM IV entregue; produto e TCC em evolução.",
    highlights: [
      "Defini backlog, critérios de pronto e de feito e priorização por sprint",
      "Conduzi o time de quatro pessoas entre necessidade do usuário e entrega técnica",
      "Integrei IA (Gemini) para classificar chamados e apoiar respostas via FAQ"
    ],
    points: [
      "Repositório central em github.com/Andr3stt/ClickDesk.",
      "PMBOK, Scrum e PDCA: da modelagem à API, interfaces e banco.",
      "API Java/Spring, SQL Server, web, desktop C# e mobile React Native.",
      "Módulo de IA para prioridade e pedidos simples.",
      "Documentação UML, manual de instalação e backlog."
    ],
    stack: ["Java", "Spring Boot", "C#", "React Native", "JavaScript", "SQL Server", "Gemini"],
    links: [
      { label: "Repositório", href: "https://github.com/Andr3stt/ClickDesk" }
    ],
    meta: "UNIP · ADS · São José dos Campos"
  },
  {
    id: "books",
    title: "CLI Books Finder",
    kicker: "Busca de livros no terminal",
    year: "2025",
    role: "Autoria",
    status: ["concluido"],
    scope: "Projeto solo · publicado no GitHub",
    summary: "CLI que consulta a Gutendex API para encontrar livros no terminal.",
    highlights: [
      "Implementei busca e exibição de resultados via API pública",
      "Publiquei o fluxo completo como projeto independente"
    ],
    points: [
      "Fluxo de busca concentrado no terminal.",
      "Consome API pública em vez de base local."
    ],
    stack: ["Linha de comando", "API REST"],
    links: [
      { label: "Repositório", href: "https://github.com/Andr3stt/CLI-Books-Finder" }
    ],
    meta: "Projeto pessoal publicado"
  },
  {
    id: "encoder",
    title: "Codificador de texto",
    kicker: "Codificar e decodificar mensagens",
    year: "2025",
    role: "Autoria",
    status: ["concluido"],
    scope: "Projeto solo · 2025",
    summary: "App para codificar e decodificar texto, publicado no GitHub.",
    highlights: [
      "Desenvolvi codificação e decodificação com interface direta",
      "Entreguei como exercício autoral fora dos sistemas de gestão"
    ],
    points: [
      "Usuário informa texto e recebe versão codificada ou original.",
      "Foco em lógica de codificação."
    ],
    stack: ["Codificação de texto"],
    links: [
      { label: "Repositório", href: "https://github.com/Andr3stt/Projeto-de-Codificador" }
    ],
    meta: "Projeto pessoal publicado"
  },
  {
    id: "forum",
    title: "API de fórum",
    kicker: "Serviço REST para discussões",
    year: "2025",
    role: "Autoria",
    status: ["concluido"],
    scope: "Backend REST · projeto solo",
    summary: "API REST para fórum, publicada como serviço HTTP.",
    highlights: [
      "Modelei e expus recursos de fórum via REST",
      "Separei o backend da interface do ClickDesk"
    ],
    points: [
      "Recorte backend: recursos de fórum por HTTP.",
      "Linha de repositórios irmãos (forum-api, For-m)."
    ],
    stack: ["API REST"],
    links: [
      { label: "Repositório", href: "https://github.com/Andr3stt/API-for-forum" }
    ],
    meta: "Projeto pessoal publicado"
  }
];

const PROFILE = {
  name: "André Luis dos Santos Barbosa",
  shortName: "André Barbosa",
  role: "Product Owner · ADS",
  location: "São José dos Campos, SP",
  school: "Universidade Paulista (UNIP)",
  email: "aluis.sjc762@gmail.com",
  github: "https://github.com/Andr3stt",
  githubHandle: "Andr3stt"
};

function interviewMailto() {
  const subject = "Entrevista — André Barbosa (Portfólio)";
  const body = [
    "Olá, André!",
    "",
    "Vi seu portfólio e gostaria de conversar sobre uma oportunidade.",
    "",
    "Atenciosamente,",
    ""
  ].join("\n");
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}