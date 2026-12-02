/**
 * Conteúdo das páginas de serviço.
 *
 * Regras editoriais:
 * - Só serviços confirmados no site (Primeira Habilitação A e B, Adição de
 *   Categoria, Reabilitação/Cassação e pacotes de 2, 5, 10 e 15 aulas de
 *   carro e moto).
 * - Sem preços, prazos garantidos ou promessas de aprovação.
 * - Regras do processo de habilitação mudam (CNH do Brasil, Contran,
 *   Detran-SP): o texto orienta a confirmar as etapas no canal oficial.
 */

export type ServiceImageKey = "carro" | "moto" | "entardecer" | "aluno";

export type ServiceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  /** Nome curto usado em links internos, breadcrumb e rodapé. */
  name: string;
  /** Título SEO (o layout acrescenta " | Auto Escola Cancun"). */
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Mensagem pré-preenchida do WhatsApp, identifica a página de origem. */
  whatsappMessage: string;
  /** Identificador para data-cta-location / relatórios. */
  ctaId: string;
  ctaLabel: string;
  image: ServiceImageKey;
  imageAlt: string;
  serviceType: string;
  sections: ServiceSection[];
  faqs: ServiceFaq[];
  related: string[];
};

const PROCESS_NOTE =
  "O processo de habilitação passou a seguir o modelo da CNH do Brasil, e as regras são definidas pelo Contran e aplicadas pelo Detran-SP. Como elas podem ser atualizadas, confirme as etapas do seu caso no aplicativo oficial CNH do Brasil ou com a nossa equipe antes de começar.";

function whatsappMessageFor(service: string) {
  return `Olá! Vim pela página de ${service} do site da Auto Escola Cancun e gostaria de mais informações.`;
}

export const SERVICES: Service[] = [
  {
    slug: "primeira-habilitacao",
    name: "Primeira Habilitação",
    seoTitle: "Primeira Habilitação em Taboão da Serra",
    metaDescription:
      "Tire sua primeira habilitação de carro, moto ou as duas em Taboão da Serra. Aulas práticas e orientação em cada etapa na Auto Escola Cancun.",
    h1: "Primeira habilitação em Taboão da Serra",
    intro:
      "Vai tirar a sua primeira CNH? Na Auto Escola Cancun, no Jardim Maria Rosa, você faz as aulas práticas de carro, de moto ou das duas categorias e recebe orientação da equipe em cada etapa, do início do processo até a prova.",
    whatsappMessage: whatsappMessageFor("Primeira Habilitação"),
    ctaId: "primeira-habilitacao",
    ctaLabel: "Quero tirar minha primeira CNH",
    image: "entardecer",
    imageAlt: "Carro da Auto Escola Cancun usado nas aulas de primeira habilitação",
    serviceType: "Primeira habilitação (CNH categorias A e B)",
    sections: [
      {
        heading: "Como funciona a primeira habilitação",
        paragraphs: [
          "Para tirar a primeira CNH é preciso passar pelos exames médico e psicológico, pela etapa teórica e pelas aulas práticas, e então ser aprovado nas provas do Detran-SP. A Cancun acompanha você nesse caminho e explica o que fazer em cada fase.",
          PROCESS_NOTE,
        ],
      },
      {
        heading: "Escolha a categoria: carro, moto ou as duas",
        paragraphs: [
          "Você pode começar pela categoria B (carro), pela categoria A (moto) ou tirar as duas juntas. Nas aulas de moto, a Cancun trabalha com motos manuais e automáticas.",
        ],
        bullets: [
          "Categoria A: para conduzir motocicletas.",
          "Categoria B: para conduzir carros.",
          "Categorias A e B: carro e moto no mesmo processo.",
        ],
      },
      {
        heading: "Aulas práticas com quem conhece Taboão da Serra",
        paragraphs: [
          "São 26 anos formando condutores na cidade. Os pacotes de aulas práticas têm 2, 5, 10 ou 15 aulas, para você escolher a quantidade que combina com o seu momento. Os valores e as condições são informados pelo WhatsApp.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quais são os requisitos para tirar a primeira habilitação?",
        answer:
          "É preciso ter pelo menos 18 anos, saber ler e escrever e ter documento de identidade e CPF. Depois disso vêm os exames médico e psicológico, a etapa teórica e as aulas práticas. A equipe da Cancun orienta você sobre a documentação.",
      },
      {
        question: "Posso tirar a CNH de carro e de moto ao mesmo tempo?",
        answer:
          "Sim. A Cancun atende a primeira habilitação nas categorias A e B, separadas ou juntas. Veja mais na página CNH de carro e moto.",
      },
      {
        question: "Já comecei o processo pelo app CNH do Brasil. Posso fazer as aulas na Cancun?",
        answer:
          "Sim. A Cancun já atende o novo processo da CNH do Brasil. Se você iniciou sua habilitação por ele, pode fazer suas aulas práticas com a gente.",
      },
      {
        question: "Quanto custa a primeira habilitação?",
        answer:
          "O valor depende da categoria e da quantidade de aulas escolhida. Chame a Cancun no WhatsApp para consultar os pacotes e as condições atuais.",
      },
    ],
    related: ["cnh-carro-e-moto", "cnh-categoria-b", "cnh-categoria-a", "aulas-praticas"],
  },
  {
    slug: "cnh-categoria-a",
    name: "CNH Categoria A (moto)",
    seoTitle: "CNH Categoria A: aulas de moto em Taboão da Serra",
    metaDescription:
      "Tire a CNH categoria A em Taboão da Serra. Aulas práticas de moto manual ou automática na Auto Escola Cancun, no Jardim Maria Rosa.",
    h1: "CNH categoria A: aulas de moto em Taboão da Serra",
    intro:
      "Quer pilotar com segurança e com a habilitação em dia? A Auto Escola Cancun prepara você para a CNH categoria A com aulas práticas de moto, em motos manuais ou automáticas.",
    whatsappMessage: whatsappMessageFor("CNH Categoria A (moto)"),
    ctaId: "cnh-categoria-a",
    ctaLabel: "Quero tirar a CNH de moto",
    image: "moto",
    imageAlt: "Motos da Auto Escola Cancun estacionadas em frente à unidade de Taboão da Serra",
    serviceType: "Habilitação categoria A (motocicleta)",
    sections: [
      {
        heading: "O que é a categoria A",
        paragraphs: [
          "A categoria A habilita para conduzir motocicletas. Você pode tirá-la como primeira habilitação ou adicioná-la a uma CNH categoria B que já possui.",
        ],
      },
      {
        heading: "Aulas de moto manual ou automática",
        paragraphs: [
          "Na Cancun você escolhe entre moto manual e moto automática para as aulas práticas. Os instrutores trabalham equilíbrio, controle e circulação no trânsito, para você ganhar confiança aos poucos.",
          "Os pacotes têm 2, 5, 10 ou 15 aulas. Quem já tem alguma prática pode começar com menos aulas; quem nunca pilotou costuma preferir mais tempo de treino.",
        ],
      },
      {
        heading: "Etapas do processo",
        paragraphs: [PROCESS_NOTE],
      },
    ],
    faqs: [
      {
        question: "Nunca subi em uma moto. Consigo fazer as aulas?",
        answer:
          "Sim. As aulas começam pelo básico e avançam no seu ritmo. Converse com a equipe pelo WhatsApp para escolher a quantidade de aulas mais adequada.",
      },
      {
        question: "Posso fazer as aulas em moto automática?",
        answer:
          "Sim. A Cancun oferece aulas de moto manual ou automática. Antes de agendar a prova, confirme com a equipe as regras atuais do exame para o tipo de moto escolhido.",
      },
      {
        question: "Já tenho CNH de carro. Preciso fazer a primeira habilitação de novo?",
        answer:
          "Não. Nesse caso o processo é a adição de categoria. Veja a página Adição de Categoria.",
      },
    ],
    related: ["adicao-de-categoria", "cnh-carro-e-moto", "aulas-praticas", "primeira-habilitacao"],
  },
  {
    slug: "cnh-categoria-b",
    name: "CNH Categoria B (carro)",
    seoTitle: "CNH Categoria B: aulas de carro em Taboão da Serra",
    metaDescription:
      "Tire a CNH categoria B em Taboão da Serra com aulas práticas de direção de carro na Auto Escola Cancun. Pacotes de 2 a 15 aulas.",
    h1: "CNH categoria B: aulas de carro em Taboão da Serra",
    intro:
      "A categoria B é a habilitação para dirigir carro. Na Auto Escola Cancun você treina com instrutores experientes nas ruas de Taboão da Serra e se prepara para a prova prática com mais segurança.",
    whatsappMessage: whatsappMessageFor("CNH Categoria B (carro)"),
    ctaId: "cnh-categoria-b",
    ctaLabel: "Quero tirar a CNH de carro",
    image: "carro",
    imageAlt: "Carro de aulas práticas da Auto Escola Cancun com a identificação da autoescola",
    serviceType: "Habilitação categoria B (automóvel)",
    sections: [
      {
        heading: "Para quem é a categoria B",
        paragraphs: [
          "É a categoria de quem quer dirigir carro no dia a dia: ir ao trabalho, levar a família ou ganhar independência. Pode ser a sua primeira habilitação ou uma adição, se você já tem a categoria A.",
        ],
      },
      {
        heading: "Aulas práticas de direção",
        paragraphs: [
          "As aulas trabalham controle do veículo, saída e parada, circulação, conversões e atenção ao trânsito real da cidade. Você escolhe o pacote de 2, 5, 10 ou 15 aulas e consulta valores e horários pelo WhatsApp.",
        ],
      },
      {
        heading: "Etapas do processo",
        paragraphs: [PROCESS_NOTE],
      },
    ],
    faqs: [
      {
        question: "Quantas aulas de carro eu preciso fazer?",
        answer:
          "Depende da sua experiência e das regras em vigor para o seu processo. A Cancun oferece pacotes de 2, 5, 10 e 15 aulas, e a equipe ajuda você a escolher.",
      },
      {
        question: "Tenho medo de dirigir. A autoescola ajuda?",
        answer:
          "Os instrutores conduzem as aulas com calma e no seu ritmo. Conte a sua situação pelo WhatsApp para a equipe indicar o melhor caminho.",
      },
      {
        question: "Já tenho CNH de moto. Como faço para dirigir carro?",
        answer:
          "Você precisa fazer a adição da categoria B. Saiba mais na página Adição de Categoria.",
      },
    ],
    related: ["primeira-habilitacao", "aulas-praticas", "adicao-de-categoria", "cnh-carro-e-moto"],
  },
  {
    slug: "cnh-carro-e-moto",
    name: "CNH de Carro e Moto (AB)",
    seoTitle: "CNH de Carro e Moto (AB) em Taboão da Serra",
    metaDescription:
      "Tire a CNH de carro e moto (categorias A e B) em Taboão da Serra. Aulas práticas das duas categorias na Auto Escola Cancun.",
    h1: "CNH de carro e moto (categorias A e B)",
    intro:
      "Quer sair habilitado para dirigir carro e pilotar moto? Na Auto Escola Cancun você pode tirar as categorias A e B no mesmo processo, com aulas práticas das duas modalidades em Taboão da Serra.",
    whatsappMessage: whatsappMessageFor("CNH de Carro e Moto (AB)"),
    ctaId: "cnh-carro-e-moto",
    ctaLabel: "Quero tirar a CNH AB",
    image: "aluno",
    imageAlt: "Aluno da Auto Escola Cancun comemorando a aprovação com a nova CNH",
    serviceType: "Habilitação categorias A e B (carro e moto)",
    sections: [
      {
        heading: "Por que tirar as duas categorias juntas",
        paragraphs: [
          "Fazendo carro e moto no mesmo processo, você organiza as etapas de uma vez e sai com a CNH AB. Para quem já sabe que vai usar os dois veículos, costuma ser o caminho mais prático.",
        ],
      },
      {
        heading: "Aulas de carro e de moto",
        paragraphs: [
          "As aulas de carro e de moto são feitas separadamente, cada uma com o seu pacote (2, 5, 10 ou 15 aulas). Na moto, você escolhe entre modelo manual ou automático.",
        ],
      },
      {
        heading: "Etapas do processo",
        paragraphs: [PROCESS_NOTE],
      },
    ],
    faqs: [
      {
        question: "Posso tirar carro e moto ao mesmo tempo sendo minha primeira habilitação?",
        answer:
          "Sim. A primeira habilitação pode ser nas categorias A e B juntas. A equipe orienta a ordem das aulas e das provas.",
      },
      {
        question: "Preciso escolher o mesmo número de aulas para carro e moto?",
        answer:
          "Não. Você pode escolher pacotes diferentes para cada categoria, de acordo com a sua experiência em cada veículo.",
      },
      {
        question: "Como consultar os valores da CNH AB?",
        answer:
          "Chame a Cancun no WhatsApp. A equipe informa os pacotes e as condições atuais para as duas categorias.",
      },
    ],
    related: ["primeira-habilitacao", "cnh-categoria-a", "cnh-categoria-b", "aulas-praticas"],
  },
  {
    slug: "adicao-de-categoria",
    name: "Adição de Categoria",
    seoTitle: "Adição de Categoria A ou B em Taboão da Serra",
    metaDescription:
      "Já tem CNH? Adicione a categoria A (moto) ou B (carro) com aulas práticas na Auto Escola Cancun, em Taboão da Serra.",
    h1: "Adição de categoria em Taboão da Serra",
    intro:
      "Já tem CNH e quer incluir a categoria que falta? Na Auto Escola Cancun você faz as aulas práticas para adicionar a categoria A (moto) à sua CNH de carro ou a categoria B (carro) à sua CNH de moto.",
    whatsappMessage: whatsappMessageFor("Adição de Categoria"),
    ctaId: "adicao-de-categoria",
    ctaLabel: "Quero adicionar uma categoria",
    image: "moto",
    imageAlt: "Motos da Auto Escola Cancun usadas nas aulas de adição de categoria A",
    serviceType: "Adição de categoria na CNH",
    sections: [
      {
        heading: "Quem pode fazer a adição",
        paragraphs: [
          "A adição é para quem já é habilitado em uma categoria e quer incluir outra. Os casos mais comuns são:",
        ],
        bullets: [
          "Tem CNH B (carro) e quer pilotar moto: adição da categoria A.",
          "Tem CNH A (moto) e quer dirigir carro: adição da categoria B.",
        ],
      },
      {
        heading: "Como funciona",
        paragraphs: [
          "Na adição você não começa do zero: faz as aulas práticas da nova categoria e a prova prática correspondente, além das etapas exigidas para o seu caso. A Cancun explica o passo a passo e indica o pacote de aulas adequado.",
          PROCESS_NOTE,
        ],
      },
    ],
    faqs: [
      {
        question: "Preciso refazer a prova teórica para adicionar categoria?",
        answer:
          "As exigências dependem do seu caso e das regras em vigor. A equipe da Cancun confirma com você o que é necessário antes de começar.",
      },
      {
        question: "Quantas aulas preciso para adicionar a moto?",
        answer:
          "Depende da sua experiência. Há pacotes de 2, 5, 10 e 15 aulas de moto, manual ou automática.",
      },
      {
        question: "Minha CNH precisa estar em dia?",
        answer:
          "Sim, é importante que a sua habilitação esteja regular. Se ela foi cassada, o caminho é a reabilitação.",
      },
    ],
    related: ["cnh-categoria-a", "cnh-categoria-b", "aulas-praticas", "reabilitacao"],
  },
  {
    slug: "aulas-praticas",
    name: "Aulas Práticas de Direção",
    seoTitle: "Aulas Práticas de Direção de Carro e Moto em Taboão",
    metaDescription:
      "Pacotes de 2, 5, 10 ou 15 aulas práticas de carro e moto em Taboão da Serra. Atendemos o novo processo da CNH do Brasil.",
    h1: "Aulas práticas de direção em Taboão da Serra",
    intro:
      "Na Auto Escola Cancun você escolhe o pacote de aulas práticas de carro ou de moto que melhor atende à sua necessidade, com 2, 5, 10 ou 15 aulas, e conta com o suporte da equipe durante todo o processo.",
    whatsappMessage: whatsappMessageFor("Aulas Práticas"),
    ctaId: "aulas-praticas",
    ctaLabel: "Quero agendar minhas aulas",
    image: "carro",
    imageAlt: "Carro de aulas práticas de direção da Auto Escola Cancun",
    serviceType: "Aulas práticas de direção (carro e moto)",
    sections: [
      {
        heading: "Pacotes de aulas de carro e moto",
        paragraphs: [
          "Os pacotes valem para carro (categoria B) e para moto (categoria A, manual ou automática). Os valores e as condições atuais são informados pelo WhatsApp.",
        ],
        bullets: ["2 aulas", "5 aulas", "10 aulas", "15 aulas"],
      },
      {
        heading: "Começou pelo app CNH do Brasil?",
        paragraphs: [
          "A Cancun já está realizando o novo processo da CNH do Brasil. Se você iniciou sua habilitação pelo novo modelo, pode fazer suas aulas práticas com a gente.",
          PROCESS_NOTE,
        ],
      },
      {
        heading: "Autoescola perto de você no Jardim Maria Rosa",
        paragraphs: [
          "A unidade fica na Av. Dr. José Maciel, 315, no Jardim Maria Rosa, em Taboão da Serra. Se você mora ou trabalha na região, fica fácil encaixar as aulas na sua rotina.",
        ],
      },
    ],
    faqs: [
      {
        question: "Qual pacote de aulas devo escolher?",
        answer:
          "Depende da sua experiência e do seu objetivo. Quem nunca dirigiu costuma precisar de mais aulas; quem já tem prática pode começar com menos. A equipe ajuda na escolha.",
      },
      {
        question: "As aulas são de carro ou de moto?",
        answer:
          "Das duas. Há pacotes para carro e para moto, e na moto você escolhe entre modelo manual ou automático.",
      },
      {
        question: "Abri meu processo pelo app CNH do Brasil. Posso fazer as aulas na Cancun?",
        answer:
          "Sim. A Cancun atende quem iniciou a habilitação pelo novo processo da CNH do Brasil.",
      },
    ],
    related: ["primeira-habilitacao", "cnh-categoria-b", "cnh-categoria-a", "adicao-de-categoria"],
  },
  {
    slug: "reabilitacao",
    name: "Reabilitação de CNH",
    seoTitle: "Reabilitação de CNH Cassada em Taboão da Serra",
    metaDescription:
      "Teve a CNH cassada? A Auto Escola Cancun orienta o processo de reabilitação e oferece aulas práticas em Taboão da Serra.",
    h1: "Reabilitação de CNH em Taboão da Serra",
    intro:
      "Teve a habilitação cassada e quer voltar a dirigir regularmente? A Auto Escola Cancun orienta o processo de reabilitação e oferece aulas práticas para você se preparar com segurança.",
    whatsappMessage: whatsappMessageFor("Reabilitação de CNH"),
    ctaId: "reabilitacao",
    ctaLabel: "Quero orientação sobre reabilitação",
    image: "entardecer",
    imageAlt: "Carro da Auto Escola Cancun usado nas aulas de reabilitação",
    serviceType: "Reabilitação de CNH após cassação",
    sections: [
      {
        heading: "Cassação e reabilitação: qual a diferença",
        paragraphs: [
          "A cassação é a penalidade que cancela o direito de dirigir. A reabilitação é o processo para voltar a ser habilitado depois de cumprido o prazo da penalidade previsto no Código de Trânsito Brasileiro.",
        ],
      },
      {
        heading: "Como a Cancun ajuda",
        paragraphs: [
          "A equipe explica as etapas do seu caso e você faz as aulas práticas de carro ou de moto para chegar à prova bem preparado. Os pacotes têm 2, 5, 10 ou 15 aulas.",
          PROCESS_NOTE,
        ],
      },
    ],
    faqs: [
      {
        question: "Quando posso pedir a reabilitação?",
        answer:
          "Depois de cumprido o prazo da cassação definido pelo Código de Trânsito Brasileiro. Confirme a situação do seu documento no Detran-SP ou no app CNH do Brasil.",
      },
      {
        question: "Preciso fazer as provas novamente?",
        answer:
          "A reabilitação exige refazer etapas do processo de habilitação. A equipe da Cancun explica quais se aplicam ao seu caso.",
      },
      {
        question: "Posso fazer as aulas práticas na Cancun durante a reabilitação?",
        answer:
          "Sim. A Cancun oferece aulas práticas de carro e de moto para quem está no processo de reabilitação.",
      },
    ],
    related: ["aulas-praticas", "cnh-categoria-b", "cnh-categoria-a", "primeira-habilitacao"],
  },
];

export function getService(slug: string): Service {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Serviço não encontrado: ${slug}`);
  }
  return service;
}
