/** Sem `discarded`, o caso mostra só o título e o texto. */
export type Decision = { title: string; why: string; discarded?: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  /** Cor do projeto. O texto sobre ela é sempre branco e passa em AA. */
  color: string;
  team: string;
  stack: string[];
  problem: string;
  /** Título da seção de decisões. O padrão é "Decisões". */
  decisionsTitle?: string;
  decisions: Decision[];
  tokens: { name: string; value: string }[];
  result: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "lock-easy",
    name: "Lock Easy",
    kind: "Aluguel de armários escolares",
    summary: "O aluno aluga o armário em menos de 1 minuto, sem dar trabalho para a secretaria.",
    color: "#66021A",
    team: "Projeto em equipe",
    stack: ["React", "Tailwind", "Node.js", "Express", "Supabase"],
    problem:
      "Alugar armário dava muito trabalho. A secretaria recebia o pagamento de cada aluno, um por um. A gente quis automatizar isso: hoje o aluno aluga o armário em menos de 1 minuto.",
    decisions: [
      {
        title: "Escolher pelo lugar, não por uma lista",
        why: "A gente desenha a planta de cada escola. O aluno abre o mapa, acha o corredor e escolhe o armário.",
        discarded: "Uma lista de números, que não mostra onde o armário fica.",
      },
      {
        title: "Cada escola tem o próprio banco",
        why: "Um único servidor atende todas as escolas, e cada uma tem o seu banco de dados. O acesso de uma escola não vale em outra.",
        discarded: "Um banco único, com os dados de todas as escolas juntos.",
      },
      {
        title: "O pagamento é confirmado no servidor",
        why: "O aluno paga, o Mercado Pago avisa o servidor e o armário é liberado. A secretaria não precisa conferir nada.",
        discarded: "Conferir comprovante por comprovante.",
      },
      {
        title: "Cada escola com as suas cores",
        why: "A escola escolhe as cores, e o sistema ajusta o tom para o texto continuar fácil de ler.",
        discarded: "Um visual igual para todas as escolas.",
      },
      {
        title: "Dá para ver o que está livre",
        why: "Azul é livre, vermelho é ocupado e listrado é manutenção.",
        discarded: "Depender só da cor para mostrar a manutenção.",
      },
    ],
    tokens: [
      { name: "--primary-color", value: "#66021A" },
      { name: "--bg-color", value: "#FAF6EF" },
      { name: "--surface-color", value: "#FFFCF7" },
      { name: "--on-bg", value: "#241A18" },
      { name: "--armario-livre", value: "#1B5FA8" },
      { name: "--armario-ocupado", value: "#B3261E" },
    ],
    result: "O sistema está no ar.",
    links: [],
  },
  {
    slug: "nima",
    name: "Nima",
    kind: "Adoção responsável de pets",
    summary: "A mesma experiência no celular e no painel da ONG.",
    color: "#013FA0",
    team: "TCC em equipe",
    stack: ["React Native", "React", "Node.js", "n8n"],
    problem:
      "Uma adoção pode falhar quando a rotina da pessoa não combina com a do animal. E, depois da adoção, a ONG pode perder o contato com o pet.",
    decisions: [
      {
        title: "Compatibilidade antes da foto bonita",
        why: "Um questionário sobre a rotina gera a porcentagem de compatibilidade, que aparece no cartão junto com o nome e a idade.",
        discarded: "Uma vitrine só de fotos, que favorece o impulso.",
      },
      {
        title: "A Patinha liga o mundo físico ao app",
        why: "A coleira leva uma tag NFC. Quem encontra o animal lê a tag e chega à página dele.",
        discarded: "Depender de o tutor lembrar de abrir o app.",
      },
    ],
    tokens: [
      { name: "--blue-deep", value: "#013FA0" },
      { name: "--blue", value: "#0151C8" },
      { name: "--honey", value: "#FFC24B" },
      { name: "--moss", value: "#1F9D6B" },
      { name: "--sand", value: "#FFF3E4" },
      { name: "--ink", value: "#0C2340" },
    ],
    result: "O projeto reúne app, painel web e automação com IA.",
    links: [
      { label: "Abrir o Nima", href: "https://adotenima.com.br" },
      { label: "Código do app", href: "https://github.com/coltrox/app-nima" },
      { label: "Código do painel", href: "https://github.com/coltrox/nima-web" },
    ],
  },
  {
    slug: "aurora-colony",
    name: "Aurora Colony",
    kind: "Hackathon da NASA",
    summary: "O painel de controle de uma colônia em Marte, feito para os engenheiros que cuidam dela.",
    color: "#0A192F",
    team: "Hackathon, em equipe, em pouco mais de 24 horas",
    stack: ["React", "Vite", "Node.js", "Express", "Sequelize", "PostgreSQL"],
    problem:
      "O hackathon foi de sexta de manhã até sábado à noite: pouco mais de 24 horas para criar uma solução do zero. Pensamos em quem mantém uma colônia em Marte funcionando: se o oxigênio cai ou uma máquina para, o engenheiro precisa saber na hora. Criamos um painel para acompanhar tudo em um lugar só e demos à colônia o nome de Aurora.",
    decisionsTitle: "O que o painel faz",
    decisions: [
      {
        title: "Central de comando",
        why: "É a primeira tela. Mostra a planta da colônia, o suporte de vida, a energia, a população e os últimos registros do sistema. O engenheiro bate o olho e sabe se está tudo bem.",
      },
      {
        title: "Monitor dos ambientes",
        why: "Cada módulo da colônia mostra oxigênio, temperatura, umidade, energia e mantimentos. Os números se atualizam sozinhos a cada 5 segundos, e o servidor guarda o histórico.",
      },
      {
        title: "Alertas quando algo sai do normal",
        why: "Cada ambiente tem uma faixa segura de temperatura. Se a leitura sai dela, o sino avisa qual é o lugar, quanto está marcando e qual era o limite. Quando volta ao normal, o alerta some.",
      },
      {
        title: "Uma tela para cada setor",
        why: "Energia, plantação, enfermaria, observatório, academia e área de lazer têm telas próprias. Na plantação, o assunto é o crescimento das plantas. Na energia, a carga e a temperatura do reator.",
      },
      {
        title: "Cadastro de ambientes e mantimentos",
        why: "Dá para cadastrar um ambiente novo com os limites de temperatura, umidade, pressão, radiação, CO₂ e oxigênio. Os mantimentos também entram, cada um com o local e a temperatura certa.",
      },
      {
        title: "Uma API por trás de tudo",
        why: "O painel em React conversa com uma API em Node.js, que salva os dados no PostgreSQL. Como não havia sensores de verdade, o servidor simula as leituras e até algumas falhas, para testar os alertas.",
      },
    ],
    tokens: [
      { name: "azul-noite", value: "#0A192F" },
      { name: "azul-borda", value: "#13305A" },
      { name: "azul", value: "#4AA3FF" },
      { name: "verde-agua", value: "#64FFDA" },
      { name: "vermelho", value: "#FF7B72" },
      { name: "texto", value: "#E6F1FF" },
    ],
    result:
      "Em pouco mais de 24 horas, a gente fez o sistema inteiro, com o painel e a API conversando entre si. O visual lembra o console de uma nave, com o céu de estrelas em movimento no fundo.",
    links: [{ label: "Ver o código", href: "https://github.com/coltrox/Aurora-Colony" }],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
