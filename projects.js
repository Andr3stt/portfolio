/**
 * Dados do portfólio.
 * tab: "atual" | "proximos" | "estudos"
 * Para um projeto novo, copie um objeto real (não placeholder),
 * preencha os campos e mude placeholder para false.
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
  clickdeskImage: "assets/clickdesk-dashboard.jpg",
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
    meta: "UNIP · ADS · São José dos Campos",
    tab: "atual",
    placeholder: false
  },
  {
    id: "slot-proximo-1",
    title: "Próximo produto",
    kicker: "Espaço reservado",
    year: "Em breve",
    role: "A definir",
    status: ["andamento"],
    scope: "Aberto para o próximo sistema",
    summary: "Ainda não definido. Quando houver um produto novo, este card vira o projeto.",
    highlights: [],
    points: [],
    stack: [],
    links: [],
    meta: "",
    tab: "proximos",
    placeholder: true
  },
  {
    id: "slot-proximo-2",
    title: "Outra frente",
    kicker: "Espaço reservado",
    year: "Em breve",
    role: "A definir",
    status: ["andamento"],
    scope: "Aberto para web, API ou mobile",
    summary: "Vaga livre. Use para um segundo projeto quando ele existir de verdade.",
    highlights: [],
    points: [],
    stack: [],
    links: [],
    meta: "",
    tab: "proximos",
    placeholder: true
  },
  {
    id: "slot-estudo-1",
    title: "Estudo ou exercício",
    kicker: "Espaço reservado",
    year: "Em breve",
    role: "A definir",
    status: ["academico"],
    scope: "Aberto para PIM, curso ou prática",
    summary: "Reservado para um estudo acadêmico ou exercício com código próprio.",
    highlights: [],
    points: [],
    stack: [],
    links: [],
    meta: "",
    tab: "estudos",
    placeholder: true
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