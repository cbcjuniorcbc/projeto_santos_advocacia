export const OFFICE = {
  name: "Santos Advocacia Especializada",
  slogan: "Direito não é favor.",
  website: "https://santosadvespecializada.com",
  address: {
    street: "Rua Cerqueira César, 841",
    neighborhood: "Jardim Santa Tereza",
    city: "Embu das Artes",
    state: "SP",
    zip: "06813-000",
    full: "Rua Cerqueira César, 841 - Jardim Santa Tereza, Embu das Artes - SP, 06813-000",
  },
  phone: "(11) 4149-3421",
  phoneTel: "+551141493421",
  whatsapp: "(11) 97382-0441",
  whatsappLink: "https://wa.me/5511973820441",
  email: "contato@santosadvespecializada.com",
  hours: "Segunda a Sexta, 09h às 18h",
  instagram: "https://www.instagram.com/santosadvespecializada/",
  facebook: "https://www.facebook.com/share/1HESSurfUi/?mibextid=wwXIfr",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.1!2d-46.8513!3d-23.6512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRua+Cerqueira+C%C3%A9sar%2C+841%2C+Embu+das+Artes!5e0!3m2!1spt-BR!2sbr!4v1",
} as const;

export const LAWYER = {
  name: "Dra. Vanessa A. Santos",
  title: "Advogada",
  bio: [
    "Advogada há mais de 20 anos, formada em 2004, com uma carreira pautada pela excelência e comprometimento com o Direito.",
    "Entre 2016 e 2020, atuou como Coordenadora da Escola Superior da Advocacia (ESA) da Subseção de Embu das Artes, onde desenvolveu e compartilhou conhecimento jurídico de alta qualidade.",
    "Possui especializações em Reforma Trabalhista, Reforma Previdenciária e Reforma do Código de Processo Civil, além de pós-graduação em Direito Previdenciário pela Faculdade Legale e em Direito Penal e Processo Penal pela Escola Paulista de Direito. Concluiu MBA em Gestão Empresarial pela Universidade Anhembi Morumbi.",
    "Atuou como Professora Assistente para o Exame de Ordem na Rede de Ensino LFG e como Professora Titular em preparação para concursos públicos na instituição Tales de Mileto. Exerceu a função de Diretora Jurídica no Conselho de Segurança CONSEG de Embu/Pirajussara.",
    "Como colunista jurídica nos jornais Correio Embuense e Tribuna 116 de Embu/SP, dedica-se a traduzir temas jurídicos complexos em informações acessíveis para a comunidade.",
  ],
  badges: [
    "Formada em 2004",
    "Coordenadora ESA Embu das Artes (2016–2020)",
    "Docente em Direito",
    "Colunista Jurídica",
    "MBA em Gestão Empresarial",
  ],
} as const;

export const PRACTICE_AREAS = [
  {
    id: "previdenciario",
    title: "Direito Previdenciário",
    description:
      "Atuação completa em benefícios previdenciários e assistenciais, com acompanhamento administrativo e judicial perante o INSS e o Poder Judiciário.",
    details: [
      "Planejamento previdenciário",
      "Aposentadorias",
      "Aposentadoria por incapacidade permanente (invalidez)",
      "Auxílio por incapacidade temporária (auxílio-doença)",
      "Benefícios decorrentes de acidente de trabalho",
      "Pensão por morte",
      "Auxílio-acidente",
      "Benefício de Prestação Continuada (BPC/LOAS)",
      "Revisão de benefícios previdenciários",
      "Recursos administrativos e ações judiciais contra o INSS",
    ],
  },
  {
    id: "civel",
    title: "Direito Cível",
    description:
      "Assessoria jurídica em demandas patrimoniais e pessoais, com atuação preventiva e contenciosa, priorizando soluções eficazes para pessoas físicas e jurídicas.",
    details: [
      "Elaboração, revisão e rescisão de contratos",
      "Cobranças judiciais e extrajudiciais",
      "Execução de títulos e cumprimento de sentença",
      "Responsabilidade civil",
      "Indenizações por danos materiais, morais e estéticos",
      "Direito do consumidor",
      "Obrigações e inadimplemento contratual",
      "Ações possessórias e conflitos patrimoniais",
      "Reparação de prejuízos decorrentes de atos ilícitos",
    ],
  },
  {
    id: "familia",
    title: "Direito da Família",
    description:
      "Atuação humanizada e estratégica na solução de conflitos familiares, sempre buscando preservar direitos e garantir segurança jurídica às partes envolvidas.",
    details: [
      "Divórcio consensual e litigioso",
      "Guarda de filhos",
      "Pensão alimentícia",
      "Regulamentação de convivência",
      "Reconhecimento e dissolução de união estável",
      "Investigação e reconhecimento de paternidade",
      "Inventário e partilha de bens",
      "Interdição e curatela",
    ],
  },
  {
    id: "assessoria",
    title: "Assessoria Jurídica Empresarial",
    description:
      "Consultoria jurídica contínua para empresas, com foco na prevenção de riscos, redução de passivos e suporte estratégico para decisões empresariais.",
    details: [
      "Consultoria jurídica preventiva",
      "Elaboração e revisão de contratos",
      "Assessoria trabalhista empresarial",
      "Recuperação de créditos",
      "Cobrança de clientes inadimplentes",
      "Gestão de passivos judiciais",
      "Defesa em ações cíveis e trabalhistas",
      "Adequação de procedimentos internos",
      "Suporte jurídico permanente para empresas",
    ],
  },
  {
    id: "trabalhista",
    title: "Direito Trabalhista",
    description:
      "Atuação estratégica na defesa dos direitos de trabalhadores e empregadores, tanto na esfera preventiva quanto contenciosa, buscando a proteção dos direitos trabalhistas e a solução eficiente de conflitos.",
    details: [
      "Rescisões contratuais e verbas rescisórias",
      "Horas extras, adicional noturno e intervalos",
      "Adicional de insalubridade e periculosidade",
      "Acidentes de trabalho e doenças ocupacionais",
      "Indenizações por danos morais, materiais e estéticos",
      "Assédio moral e assédio sexual",
      "Reconhecimento de vínculo empregatício",
      "FGTS, estabilidade e demais direitos trabalhistas",
      "Defesa em reclamações trabalhistas",
      "Atuação perante a Justiça do Trabalho",
    ],
  },
] as const;

export const DIFFERENTIALS = [
  {
    title: "20+ Anos de Experiência",
    description: "Carreira iniciada em 2004, com trajetória sólida e comprovada no Direito.",
    icon: "calendar",
  },
  {
    title: "Atendimento Personalizado",
    description: "Escritório boutique focado na atenção individualizada a cada cliente.",
    icon: "person",
  },
  {
    title: "Especialização Comprovada",
    description: "Pós-graduações, MBA e formações específicas nas áreas de atuação.",
    icon: "diploma",
  },
  {
    title: "Presença Regional",
    description: "Sólida atuação em Embu das Artes e toda a Grande São Paulo.",
    icon: "map",
  },
] as const;
