export const groups = ["Sites e apps web", "Apps de celular", "Back-end e Java"] as const;
export type Group = (typeof groups)[number];

export type ArchiveItem = {
  name: string;
  context: string;
  text: string;
  /** "Destaque" vira cartão grande; os outros entram na lista do grupo. */
  group: Group | "Destaque";
  stack: string[];
  /** Página do projeto dentro deste site. */
  page?: string;
  site?: string;
  code?: string;
};

const github = "https://github.com/coltrox/";

export const archive: ArchiveItem[] = [
  {
    name: "Aurora Colony",
    context: "Hackathon da NASA, em equipe",
    text: "Painel para os engenheiros cuidarem de uma colônia em Marte: oxigênio, energia, plantação e máquinas em um lugar só.",
    group: "Destaque",
    stack: ["React", "Node.js", "Express", "PostgreSQL"],
    page: "/projetos/aurora-colony",
    code: `${github}Aurora-Colony`,
  },
  {
    name: "Juliana Costa Advocacia",
    context: "Site profissional",
    text: "Página de uma advogada de Campinas, com áreas de atuação, dúvidas frequentes e contato pelo WhatsApp.",
    group: "Destaque",
    stack: ["React", "Vite", "GSAP"],
    site: "https://julianasoaresdacosta.com.br",
    code: `${github}julianacosta-adv`,
  },
  {
    name: "by flora studio",
    context: "Portfólio de social media",
    text: "Site leve, pensado primeiro para o celular, para ser o link principal da bio do Instagram.",
    group: "Sites e apps web",
    stack: ["HTML", "CSS", "JavaScript"],
    site: "https://portifolio-flora.vercel.app",
    code: `${github}portifolio-flora`,
  },
  {
    name: "Pede Um Docinho",
    context: "Vitrine de doces",
    text: "Catálogo com categorias e galeria de fotos por produto. O pedido segue pelo WhatsApp.",
    group: "Sites e apps web",
    stack: ["React", "Supabase"],
    site: "https://pede-umdocinho.vercel.app",
    code: `${github}pede-umdocinho`,
  },
  {
    name: "Meu Planejador Financeiro",
    context: "App que instala no celular",
    text: "Compara investimentos, calcula metas e guarda os dados no próprio aparelho.",
    group: "Sites e apps web",
    stack: ["JavaScript", "PWA"],
    site: "https://finance-vo.vercel.app",
    code: `${github}finance-vo`,
  },
  {
    name: "Painel IoT",
    context: "Internet das coisas",
    text: "App que mostra temperatura e umidade e comanda a luz por MQTT, com histórico das leituras e um simulador do aparelho.",
    group: "Destaque",
    stack: ["React Native", "Expo", "MQTT"],
    code: `${github}Painel-IoT-MQTT`,
  },
  {
    name: "Cadastro de Pessoas",
    context: "Exercício de CRUD",
    text: "Criação, edição e busca em tempo real, com avisos de carregamento e de erro de conexão.",
    group: "Apps de celular",
    stack: ["React Native", "Expo"],
    code: `${github}Cadastro-Pessoas-React-Native`,
  },
  {
    name: "Recursos Nativos",
    context: "Atividade de mobile",
    text: "Acesso à galeria e aos contatos, com pedido de permissão claro e tratamento de quando a pessoa recusa.",
    group: "Apps de celular",
    stack: ["React Native", "Expo"],
    code: `${github}Acesso-a-Recursos-Nativos`,
  },
  {
    name: "Calculadora de IMC",
    context: "App de saúde",
    text: "Calcula o IMC, mostra a classificação e a faixa de peso ideal para a altura.",
    group: "Apps de celular",
    stack: ["React Native", "Expo"],
    code: `${github}CalculadoraIMC`,
  },
  {
    name: "Cadastro de Produtos",
    context: "Atividade de MVC",
    text: "Produtos e categorias com criação, edição, exclusão e filtro por categoria.",
    group: "Back-end e Java",
    stack: ["Node.js", "Express", "EJS", "SQLite"],
    code: `${github}Cadastro-de-Produtos-MVC`,
  },
  {
    name: "Snake",
    context: "Jogo no navegador",
    text: "O clássico refeito em um único arquivo, com dificuldade que aumenta aos poucos.",
    group: "Sites e apps web",
    stack: ["HTML", "CSS", "JavaScript"],
    site: "https://coltrox.github.io/Snake-Game/",
    code: `${github}Snake-Game`,
  },
  {
    name: "Resumos Escolares",
    context: "Trabalho escolar em equipe",
    text: "Resumos de história, geografia e biologia no terminal, feitos com orientação a objetos.",
    group: "Back-end e Java",
    stack: ["Java"],
    code: `${github}Resumos-Escolares`,
  },
  {
    name: "Cadastro em Java Swing",
    context: "Programa de desktop",
    text: "Formulário com validação dos campos e gravação em arquivo de texto.",
    group: "Back-end e Java",
    stack: ["Java", "Swing"],
    code: `${github}Cadastro-Java-Swing`,
  },
];
