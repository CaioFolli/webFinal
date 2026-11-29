// ==========================================
// Elos - Dados fictícios do site
// Todas as instituições, doações e notificações são inventadas
// ==========================================

// ---------- Instituições, ONGs e centros de caridade ----------
let instituicoes = [
  {
    id: 1,
    nome: "Instituto Bem Viver",
    tipo: "ONG",
    categorias: ["alimentos", "roupas", "higiene"],
    descricao: "Doações de alimentos não perecíveis para famílias em vulnerabilidade.",
    sobre: "Trabalhamos com o apoio de famílias em situação de vulnerabilidade social, oferecendo alimentos, educação e assistência básica. Além das cestas básicas, temos oficinas de culinária e acompanhamento com assistentes sociais voluntárias.",
    cidade: "São Paulo",
    estado: "SP",
    site: "www.bemviver.org.br",
    email: "contato@bemviver.org.br",
    fundacao: 2009,
    atendidos: "450 famílias por mês",
    entrega: "Rua das Flores, 120 - Vila Mariana. Segunda a sexta, das 9h às 17h.",
    necessidades: [
      { categoria: "alimentos", nome: "Alimentos não perecíveis", detalhe: "Arroz, feijão, óleo, leite...", atual: 120, meta: 200 },
      { categoria: "roupas", nome: "Roupas e calçados", detalhe: "Infantil e adulto", atual: 43, meta: 100 },
      { categoria: "higiene", nome: "Produtos de higiene", detalhe: "Sabonete, pasta, absorvente...", atual: 30, meta: 100 }
    ],
    campanhasAnteriores: [
      { nome: "Natal Sem Fome", data: "Dezembro de 2025", resultado: "1.200 cestas básicas entregues" },
      { nome: "Inverno Solidário", data: "Junho de 2025", resultado: "800 agasalhos arrecadados" },
      { nome: "Volta às Aulas", data: "Fevereiro de 2025", resultado: "300 kits escolares" }
    ]
  },
  {
    id: 2,
    nome: "Lar Infantil Luz do Amanhã",
    tipo: "Orfanato",
    categorias: ["alimentos", "higiene", "roupas"],
    descricao: "Alimentos, leite e produtos de higiene para crianças.",
    sobre: "Acolhemos crianças e adolescentes de 0 a 17 anos afastados das famílias por decisão judicial. Oferecemos moradia, alimentação, acompanhamento escolar e psicológico até a reintegração familiar ou adoção.",
    cidade: "Curitiba",
    estado: "PR",
    site: "www.luzdoamanha.org.br",
    email: "lar@luzdoamanha.org.br",
    fundacao: 1998,
    atendidos: "42 crianças acolhidas",
    entrega: "Av. Central, 45 - Boa Vista. Todos os dias, das 8h às 18h.",
    necessidades: [
      { categoria: "alimentos", nome: "Leite e cereais", detalhe: "Leite em pó, aveia, achocolatado", atual: 80, meta: 80 },
      { categoria: "higiene", nome: "Higiene infantil", detalhe: "Fraldas, lenços umedecidos, sabonete", atual: 10, meta: 60 },
      { categoria: "roupas", nome: "Roupas infantis", detalhe: "Tamanhos 2 a 12", atual: 25, meta: 70 }
    ],
    campanhasAnteriores: [
      { nome: "Dia das Crianças Feliz", data: "Outubro de 2025", resultado: "42 crianças presenteadas" },
      { nome: "Campanha do Leite", data: "Agosto de 2025", resultado: "600 latas de leite em pó" }
    ]
  },
  {
    id: 3,
    nome: "Orfanato Santa Menefreda",
    tipo: "Orfanato",
    categorias: ["alimentos", "higiene"],
    descricao: "Alimentos, leite e produtos de higiene para crianças.",
    sobre: "Casa de acolhimento para crianças em situação de risco na zona leste de São Paulo. Funcionamos há mais de 40 anos com o apoio de voluntários e doações da comunidade.",
    cidade: "São Paulo",
    estado: "SP",
    site: "www.santamenefreda.org.br",
    email: "contato@santamenefreda.org.br",
    fundacao: 1982,
    atendidos: "30 crianças acolhidas",
    entrega: "Rua do Carmo, 300 - Itaquera. Segunda a sábado, das 8h às 16h.",
    necessidades: [
      { categoria: "alimentos", nome: "Alimentos", detalhe: "Arroz, leite, frutas", atual: 15, meta: 50 },
      { categoria: "higiene", nome: "Produtos de higiene", detalhe: "Shampoo infantil, escovas de dente", atual: 20, meta: 40 }
    ],
    campanhasAnteriores: [
      { nome: "Páscoa Doce", data: "Abril de 2025", resultado: "250 ovos de Páscoa" },
      { nome: "Reforma do Quarto", data: "Janeiro de 2025", resultado: "15 camas e colchões novos" }
    ]
  },
  {
    id: 4,
    nome: "Campanha SOS Enchentes",
    tipo: "Campanha",
    categorias: ["alimentos", "roupas", "higiene"],
    descricao: "Alimentos e água potável para famílias afetadas pelas chuvas.",
    sobre: "Campanha emergencial de apoio às vítimas das chuvas no Rio Grande do Sul. Os itens são separados por voluntários e enviados para os abrigos da região metropolitana de Porto Alegre.",
    cidade: "Porto Alegre",
    estado: "RS",
    site: "www.sosenchentes.org.br",
    email: "ajuda@sosenchentes.org.br",
    fundacao: 2024,
    atendidos: "12 abrigos temporários",
    entrega: "Ponto de coleta no Mercado Público - Centro Histórico. Todos os dias, das 7h às 20h.",
    necessidades: [
      { categoria: "alimentos", nome: "Água e alimentos", detalhe: "Água potável, enlatados", atual: 300, meta: 1000 },
      { categoria: "roupas", nome: "Roupas e cobertores", detalhe: "Agasalhos, cobertores", atual: 120, meta: 500 },
      { categoria: "higiene", nome: "Kits de higiene", detalhe: "Sabonete, papel higiênico, escova", atual: 210, meta: 400 }
    ],
    campanhasAnteriores: [
      { nome: "SOS Vale do Taquari", data: "Setembro de 2023", resultado: "40 toneladas de doações" },
      { nome: "Reconstruir Juntos", data: "Julho de 2024", resultado: "350 famílias com móveis novos" }
    ]
  },
  {
    id: 5,
    nome: "Projeto ARCA",
    tipo: "ONG",
    categorias: ["outros"],
    descricao: "Cobertores, ração e água potável para animais em necessidade.",
    sobre: "Resgatamos, tratamos e encaminhamos para adoção cães e gatos abandonados na Grande Vitória. Também fazemos mutirões de castração gratuita em bairros carentes.",
    cidade: "Vitória",
    estado: "ES",
    site: "www.projetoarca.org.br",
    email: "adote@projetoarca.org.br",
    fundacao: 2014,
    atendidos: "180 animais no abrigo",
    entrega: "Rua da Praia, 10 - Jardim Camburi. Sábados e domingos, das 9h às 15h.",
    necessidades: [
      { categoria: "outros", nome: "Ração", detalhe: "Ração para cães e gatos", atual: 40, meta: 120 },
      { categoria: "outros", nome: "Cobertores e caminhas", detalhe: "Podem ser usados", atual: 18, meta: 50 }
    ],
    campanhasAnteriores: [
      { nome: "Feira de Adoção de Primavera", data: "Setembro de 2025", resultado: "64 animais adotados" },
      { nome: "Castra Vitória", data: "Março de 2025", resultado: "320 castrações gratuitas" },
      { nome: "Ração Solidária", data: "Dezembro de 2024", resultado: "2 toneladas de ração" }
    ]
  },
  {
    id: 6,
    nome: "Projeto Aconchego",
    tipo: "Instituição Social",
    categorias: ["roupas", "higiene"],
    descricao: "Cobertores, lençóis e agasalhos para pessoas em situação de rua durante o inverno.",
    sobre: "Fazemos rondas noturnas levando sopa, cobertores e itens de higiene para pessoas em situação de rua no centro de Belo Horizonte. Também ajudamos a encaminhar para abrigos e serviços de saúde.",
    cidade: "Belo Horizonte",
    estado: "MG",
    site: "www.aconchego.org.br",
    email: "ronda@aconchego.org.br",
    fundacao: 2016,
    atendidos: "250 pessoas por semana",
    entrega: "Praça da Estação - Centro. Quartas-feiras, às 18h.",
    necessidades: [
      { categoria: "roupas", nome: "Agasalhos e cobertores", detalhe: "Casacos, meias, cobertores", atual: 55, meta: 150 },
      { categoria: "higiene", nome: "Kits de higiene", detalhe: "Sabonete, desodorante, aparelho de barbear", atual: 35, meta: 100 }
    ],
    campanhasAnteriores: [
      { nome: "Noite Quente", data: "Julho de 2025", resultado: "1.100 cobertores distribuídos" },
      { nome: "Banho Digno", data: "Março de 2025", resultado: "Instalação de chuveiro comunitário" }
    ]
  },
  {
    id: 7,
    nome: "Escola Semear",
    tipo: "ONG",
    categorias: ["escolares"],
    descricao: "Material escolar para crianças de comunidades carentes.",
    sobre: "Oferecemos reforço escolar gratuito no contraturno para crianças do ensino fundamental em Salvador. Nossos professores são voluntários e estudantes de licenciatura.",
    cidade: "Salvador",
    estado: "BA",
    site: "www.escolasemear.org.br",
    email: "secretaria@escolasemear.org.br",
    fundacao: 2011,
    atendidos: "160 alunos",
    entrega: "Rua Nova, 88 - Liberdade. Segunda a sexta, das 8h às 17h.",
    necessidades: [
      { categoria: "escolares", nome: "Material escolar", detalhe: "Cadernos, lápis, mochilas", atual: 70, meta: 200 },
      { categoria: "escolares", nome: "Livros paradidáticos", detalhe: "Para 6 a 12 anos", atual: 40, meta: 100 }
    ],
    campanhasAnteriores: [
      { nome: "Mochila Cheia", data: "Janeiro de 2026", resultado: "180 mochilas completas" },
      { nome: "Leitura em Família", data: "Agosto de 2025", resultado: "500 livros doados" }
    ]
  },
  {
    id: 8,
    nome: "Cozinha Comunitária Prato Cheio",
    tipo: "Centro de Caridade",
    categorias: ["alimentos"],
    descricao: "Refeições gratuitas todos os dias para quem precisa.",
    sobre: "Servimos almoço gratuito de segunda a sábado para moradores do bairro e pessoas em situação de rua. Toda a comida é preparada por voluntárias da própria comunidade.",
    cidade: "Recife",
    estado: "PE",
    site: "www.pratocheio.org.br",
    email: "cozinha@pratocheio.org.br",
    fundacao: 2018,
    atendidos: "300 refeições por dia",
    entrega: "Rua do Sol, 215 - Santo Amaro. Segunda a sábado, das 7h às 11h.",
    necessidades: [
      { categoria: "alimentos", nome: "Arroz e feijão", detalhe: "Pacotes de 1 kg ou 5 kg", atual: 150, meta: 400 },
      { categoria: "alimentos", nome: "Óleo e temperos", detalhe: "Óleo, sal, alho, cebola", atual: 30, meta: 80 }
    ],
    campanhasAnteriores: [
      { nome: "Ceia de Natal Comunitária", data: "Dezembro de 2025", resultado: "900 pessoas atendidas" },
      { nome: "Mutirão do Feijão", data: "Maio de 2025", resultado: "2 toneladas de feijão" }
    ]
  },
  {
    id: 9,
    nome: "Abrigo Esperança Viva",
    tipo: "Instituição Social",
    categorias: ["higiene", "roupas"],
    descricao: "Acolhimento para mulheres e filhos em situação de violência.",
    sobre: "Oferecemos moradia temporária, apoio jurídico e psicológico para mulheres vítimas de violência e seus filhos. O endereço do abrigo é sigiloso, por isso as doações são recebidas em um ponto parceiro.",
    cidade: "Fortaleza",
    estado: "CE",
    site: "www.esperancaviva.org.br",
    email: "doacoes@esperancaviva.org.br",
    fundacao: 2007,
    atendidos: "25 famílias por mês",
    entrega: "Ponto parceiro: Paróquia do Bairro de Fátima, Av. 13 de Maio, 900. Terça a sexta, das 9h às 16h.",
    necessidades: [
      { categoria: "higiene", nome: "Higiene feminina", detalhe: "Absorventes, sabonete íntimo", atual: 60, meta: 150 },
      { categoria: "roupas", nome: "Roupas femininas e infantis", detalhe: "Em bom estado", atual: 40, meta: 120 }
    ],
    campanhasAnteriores: [
      { nome: "Dignidade Menstrual", data: "Março de 2025", resultado: "4.000 pacotes de absorvente" },
      { nome: "Recomeço com Estilo", data: "Novembro de 2024", resultado: "700 peças de roupa" }
    ]
  },
  {
    id: 10,
    nome: "ONG Mãos que Ajudam",
    tipo: "ONG",
    categorias: ["alimentos", "higiene"],
    descricao: "Cestas básicas e kits de higiene para comunidades ribeirinhas.",
    sobre: "Levamos doações de barco para comunidades ribeirinhas do Rio Negro que ficam a até 2 dias de viagem de Manaus. Também fazemos ações de saúde com médicos voluntários.",
    cidade: "Manaus",
    estado: "AM",
    site: "www.maosqueajudam.org.br",
    email: "barco@maosqueajudam.org.br",
    fundacao: 2012,
    atendidos: "18 comunidades ribeirinhas",
    entrega: "Porto da Ceasa, galpão 3. Segunda a sexta, das 8h às 14h.",
    necessidades: [
      { categoria: "alimentos", nome: "Cestas básicas", detalhe: "Itens não perecíveis", atual: 90, meta: 300 },
      { categoria: "higiene", nome: "Kits de higiene", detalhe: "Sabonete, pasta, filtro de água", atual: 75, meta: 200 }
    ],
    campanhasAnteriores: [
      { nome: "Seca no Rio Negro", data: "Outubro de 2024", resultado: "50 toneladas de alimentos e água" },
      { nome: "Barco da Saúde", data: "Junho de 2025", resultado: "1.300 atendimentos médicos" }
    ]
  },
  {
    id: 11,
    nome: "Instituto Semear Futuro",
    tipo: "ONG",
    categorias: ["escolares"],
    descricao: "Cursos de informática e reforço para jovens da periferia.",
    sobre: "Preparamos jovens de 14 a 18 anos para o vestibular e para o primeiro emprego, com aulas de informática, português e matemática. Muitos dos nossos professores são ex-alunos.",
    cidade: "Goiânia",
    estado: "GO",
    site: "www.semearfuturo.org.br",
    email: "contato@semearfuturo.org.br",
    fundacao: 2015,
    atendidos: "220 jovens por ano",
    entrega: "Rua 10, nº 500 - Setor Leste Universitário. Segunda a sexta, das 13h às 21h.",
    necessidades: [
      { categoria: "escolares", nome: "Cadernos e canetas", detalhe: "Qualquer marca", atual: 120, meta: 250 },
      { categoria: "escolares", nome: "Livros de vestibular", detalhe: "Edições a partir de 2020", atual: 15, meta: 80 }
    ],
    campanhasAnteriores: [
      { nome: "Computador para Todos", data: "Abril de 2025", resultado: "35 computadores reformados" },
      { nome: "Rumo ao ENEM", data: "Outubro de 2025", resultado: "48 alunos aprovados em faculdades" }
    ]
  },
  {
    id: 12,
    nome: "Lar dos Idosos Bem-Querer",
    tipo: "Instituição Social",
    categorias: ["alimentos", "higiene"],
    descricao: "Casa de repouso filantrópica para idosos sem família.",
    sobre: "Cuidamos de idosos que não têm família ou condições de morar sozinhos. Além do cuidado diário, temos atividades de música, artesanato e fisioterapia com voluntários.",
    cidade: "Florianópolis",
    estado: "SC",
    site: "www.bemquerer.org.br",
    email: "lar@bemquerer.org.br",
    fundacao: 1991,
    atendidos: "38 idosos",
    entrega: "Rua das Gaivotas, 77 - Coqueiros. Todos os dias, das 9h às 17h.",
    necessidades: [
      { categoria: "higiene", nome: "Fraldas geriátricas", detalhe: "Tamanhos M e G", atual: 200, meta: 600 },
      { categoria: "alimentos", nome: "Alimentos diet", detalhe: "Biscoitos e leite sem açúcar", atual: 45, meta: 100 }
    ],
    campanhasAnteriores: [
      { nome: "Adote um Vovô no Natal", data: "Dezembro de 2025", resultado: "38 idosos presenteados" },
      { nome: "Fralda Solidária", data: "Julho de 2025", resultado: "5.000 fraldas geriátricas" }
    ]
  },
  {
    id: 13,
    nome: "Associação Recomeçar",
    tipo: "Instituição Social",
    categorias: ["roupas", "higiene"],
    descricao: "Apoio para pessoas em situação de rua voltarem ao mercado de trabalho.",
    sobre: "Ajudamos pessoas em situação de rua a tirar documentos, montar currículo e conseguir o primeiro emprego. Também doamos roupas para entrevistas e kits de higiene.",
    cidade: "Rio de Janeiro",
    estado: "RJ",
    site: "www.recomecar.org.br",
    email: "contato@recomecar.org.br",
    fundacao: 2013,
    atendidos: "120 pessoas por mês",
    entrega: "Rua do Lavradio, 160 - Lapa. Segunda a sexta, das 10h às 18h.",
    necessidades: [
      { categoria: "roupas", nome: "Roupas sociais", detalhe: "Camisas, calças e sapatos", atual: 30, meta: 100 },
      { categoria: "higiene", nome: "Kits de higiene", detalhe: "Desodorante, barbeador, sabonete", atual: 50, meta: 120 }
    ],
    campanhasAnteriores: [
      { nome: "Vestir para Vencer", data: "Agosto de 2025", resultado: "90 pessoas contratadas" },
      { nome: "Documento é Cidadania", data: "Março de 2025", resultado: "260 documentos emitidos" }
    ]
  },
  {
    id: 14,
    nome: "Casa de Apoio Acolher",
    tipo: "Centro de Caridade",
    categorias: ["higiene", "alimentos"],
    descricao: "Hospedagem para pacientes do interior em tratamento de câncer.",
    sobre: "Recebemos pacientes do interior do Pará e seus acompanhantes durante o tratamento contra o câncer em Belém. Oferecemos quarto, alimentação e transporte até o hospital.",
    cidade: "Belém",
    estado: "PA",
    site: "www.casaacolher.org.br",
    email: "acolher@casaacolher.org.br",
    fundacao: 2005,
    atendidos: "60 hóspedes por mês",
    entrega: "Travessa Mauriti, 1200 - Marco. Segunda a sábado, das 8h às 18h.",
    necessidades: [
      { categoria: "higiene", nome: "Higiene e limpeza", detalhe: "Escovas de dente, álcool, detergente", atual: 70, meta: 150 },
      { categoria: "alimentos", nome: "Alimentos", detalhe: "Leite, café, açúcar, frutas", atual: 55, meta: 120 }
    ],
    campanhasAnteriores: [
      { nome: "Outubro Rosa Acolher", data: "Outubro de 2025", resultado: "300 lenços e perucas doados" },
      { nome: "Café da Manhã Solidário", data: "Maio de 2025", resultado: "Café da manhã garantido por 6 meses" }
    ]
  },
  {
    id: 15,
    nome: "Projeto Ponte Solidária",
    tipo: "ONG",
    categorias: ["alimentos", "roupas"],
    descricao: "Liga quem quer doar com famílias das cidades-satélite.",
    sobre: "Mapeamos famílias em situação de insegurança alimentar nas regiões administrativas do DF e montamos rotas de entrega com motoristas voluntários.",
    cidade: "Brasília",
    estado: "DF",
    site: "www.pontesolidaria.org.br",
    email: "voluntarios@pontesolidaria.org.br",
    fundacao: 2020,
    atendidos: "380 famílias por mês",
    entrega: "SCS Quadra 2, Bloco C - Asa Sul. Terça a sábado, das 9h às 17h.",
    necessidades: [
      { categoria: "alimentos", nome: "Cestas básicas", detalhe: "Itens não perecíveis", atual: 210, meta: 380 },
      { categoria: "roupas", nome: "Roupas infantis", detalhe: "Tamanhos 1 a 10", atual: 40, meta: 150 }
    ],
    campanhasAnteriores: [
      { nome: "Rota da Fome Zero", data: "Abril de 2025", resultado: "3.000 cestas entregues" },
      { nome: "Natal na Ponte", data: "Dezembro de 2024", resultado: "1.500 brinquedos doados" }
    ]
  },
  {
    id: 16,
    nome: "Biblioteca Comunitária Letras do Bairro",
    tipo: "ONG",
    categorias: ["escolares"],
    descricao: "Biblioteca gratuita e clube de leitura para crianças.",
    sobre: "Transformamos uma garagem em biblioteca comunitária com mais de 4 mil livros. Fazemos contação de histórias para crianças e emprestamos livros para toda a vizinhança.",
    cidade: "Teresina",
    estado: "PI",
    site: "www.letrasdobairro.org.br",
    email: "biblioteca@letrasdobairro.org.br",
    fundacao: 2017,
    atendidos: "600 leitores cadastrados",
    entrega: "Rua Coelho de Resende, 45 - Dirceu. Terça a sábado, das 14h às 19h.",
    necessidades: [
      { categoria: "escolares", nome: "Livros infantis", detalhe: "Novos ou usados em bom estado", atual: 180, meta: 300 },
      { categoria: "escolares", nome: "Lápis de cor e papel", detalhe: "Para as oficinas", atual: 20, meta: 60 }
    ],
    campanhasAnteriores: [
      { nome: "Um Livro, Um Sorriso", data: "Novembro de 2025", resultado: "1.200 livros arrecadados" },
      { nome: "Férias com Leitura", data: "Julho de 2025", resultado: "90 crianças no clube de leitura" }
    ]
  },
  {
    id: 17,
    nome: "Campanha Agasalho Solidário",
    tipo: "Campanha",
    categorias: ["roupas"],
    descricao: "Casacos e cobertores para enfrentar o frio intenso.",
    sobre: "Campanha anual que arrecada roupas de frio para pessoas em situação de rua e famílias carentes da região de Curitiba. As peças passam por triagem e lavagem antes de serem entregues.",
    cidade: "Curitiba",
    estado: "PR",
    site: "www.agasalhosolidario.org.br",
    email: "campanha@agasalhosolidario.org.br",
    fundacao: 2010,
    atendidos: "Mais de 5 mil pessoas por inverno",
    entrega: "Pontos de coleta nos terminais de ônibus Guadalupe e Portão. Todos os dias.",
    necessidades: [
      { categoria: "roupas", nome: "Casacos e blusas", detalhe: "Adulto e infantil", atual: 900, meta: 3000 },
      { categoria: "roupas", nome: "Cobertores", detalhe: "Novos ou usados limpos", atual: 400, meta: 1500 }
    ],
    campanhasAnteriores: [
      { nome: "Agasalho 2025", data: "Maio a agosto de 2025", resultado: "28 mil peças arrecadadas" },
      { nome: "Agasalho 2024", data: "Maio a agosto de 2024", resultado: "22 mil peças arrecadadas" }
    ]
  },
  {
    id: 18,
    nome: "Campanha SOS Caxias do Sul",
    tipo: "Campanha",
    categorias: ["alimentos", "higiene", "roupas"],
    descricao: "Reconstrução das famílias atingidas pelo temporal na Serra Gaúcha.",
    sobre: "Campanha criada após o temporal que atingiu Caxias do Sul. A fase de emergência foi encerrada em novembro de 2026, mas seguimos arrecadando para ajudar as famílias a reconstruírem suas casas.",
    cidade: "Caxias do Sul",
    estado: "RS",
    site: "www.soscaxias.org.br",
    email: "sos@soscaxias.org.br",
    fundacao: 2026,
    atendidos: "1.400 famílias",
    entrega: "Pavilhões da Festa da Uva - portão 2. Segunda a sábado, das 8h às 18h.",
    necessidades: [
      { categoria: "higiene", nome: "Kits de higiene e limpeza", detalhe: "Água sanitária, rodo, sabão", atual: 950, meta: 1000 },
      { categoria: "alimentos", nome: "Alimentos", detalhe: "Não perecíveis", atual: 1800, meta: 2000 },
      { categoria: "roupas", nome: "Roupa de cama", detalhe: "Lençóis e travesseiros", atual: 300, meta: 800 }
    ],
    campanhasAnteriores: [
      { nome: "Fase de emergência", data: "Outubro e novembro de 2026", resultado: "60 toneladas de doações" }
    ]
  },
  {
    id: 19,
    nome: "Centro de Caridade Raio de Sol",
    tipo: "Centro de Caridade",
    categorias: ["alimentos", "roupas"],
    descricao: "Sopão, bazar beneficente e distribuição de roupas.",
    sobre: "Há mais de 30 anos servimos sopa todas as noites e mantemos um bazar beneficente cuja renda ajuda a pagar o aluguel do centro. Qualquer pessoa pode ser voluntária.",
    cidade: "São Luís",
    estado: "MA",
    site: "www.raiodesol.org.br",
    email: "contato@raiodesol.org.br",
    fundacao: 1993,
    atendidos: "200 pratos de sopa por noite",
    entrega: "Rua Grande, 1500 - Centro. Segunda a sexta, das 14h às 20h.",
    necessidades: [
      { categoria: "alimentos", nome: "Legumes e macarrão", detalhe: "Para o sopão", atual: 60, meta: 150 },
      { categoria: "roupas", nome: "Roupas para o bazar", detalhe: "Qualquer tamanho", atual: 200, meta: 400 }
    ],
    campanhasAnteriores: [
      { nome: "Bazar de São João", data: "Junho de 2025", resultado: "R$ 8 mil arrecadados" },
      { nome: "Sopa Quentinha", data: "Março de 2025", resultado: "6 mil pratos servidos" }
    ]
  },
  {
    id: 20,
    nome: "Instituto Água Viva do Sertão",
    tipo: "ONG",
    categorias: ["alimentos", "outros"],
    descricao: "Cisternas e cestas básicas para famílias do semiárido.",
    sobre: "Construímos cisternas para guardar água da chuva em comunidades rurais do Cariri paraibano e distribuímos cestas básicas nos meses de seca.",
    cidade: "Campina Grande",
    estado: "PB",
    site: "www.aguavivasertao.org.br",
    email: "sertao@aguavivasertao.org.br",
    fundacao: 2008,
    atendidos: "75 comunidades rurais",
    entrega: "Av. Floriano Peixoto, 800 - Centro. Segunda a sexta, das 8h às 16h.",
    necessidades: [
      { categoria: "alimentos", nome: "Cestas básicas", detalhe: "Itens não perecíveis", atual: 130, meta: 400 },
      { categoria: "outros", nome: "Filtros de barro", detalhe: "Novos", atual: 25, meta: 100 }
    ],
    campanhasAnteriores: [
      { nome: "Mil Cisternas", data: "2023 a 2025", resultado: "1.000 cisternas construídas" },
      { nome: "Seca Sem Fome", data: "Outubro de 2025", resultado: "2.500 cestas entregues" }
    ]
  },
  {
    id: 21,
    nome: "Orfanato Pequenos Passos",
    tipo: "Orfanato",
    categorias: ["roupas", "escolares", "higiene"],
    descricao: "Lar para crianças de 3 a 12 anos.",
    sobre: "Somos uma casa-lar com mães sociais que cuidam das crianças como uma família. Todas estudam na escola pública do bairro e fazem atividades de esporte e música.",
    cidade: "Natal",
    estado: "RN",
    site: "www.pequenospassos.org.br",
    email: "casa@pequenospassos.org.br",
    fundacao: 2002,
    atendidos: "24 crianças acolhidas",
    entrega: "Rua das Dunas, 33 - Ponta Negra. Segunda a sábado, das 9h às 17h.",
    necessidades: [
      { categoria: "escolares", nome: "Material escolar", detalhe: "Cadernos, estojos, mochilas", atual: 10, meta: 24 },
      { categoria: "roupas", nome: "Uniformes e tênis", detalhe: "Tamanhos 28 a 36", atual: 8, meta: 24 },
      { categoria: "higiene", nome: "Protetor solar e sabonete", detalhe: "Infantil", atual: 12, meta: 40 }
    ],
    campanhasAnteriores: [
      { nome: "Natal dos Pequenos", data: "Dezembro de 2025", resultado: "24 crianças presenteadas" },
      { nome: "Tênis Novo", data: "Fevereiro de 2025", resultado: "48 pares de tênis" }
    ]
  },
  {
    id: 22,
    nome: "Abrigo Infantil Arco-Íris",
    tipo: "Orfanato",
    categorias: ["alimentos", "higiene", "roupas"],
    descricao: "Acolhimento de bebês e crianças pequenas.",
    sobre: "Acolhemos bebês e crianças de até 6 anos enquanto a Justiça decide sobre a guarda. Contamos com uma equipe de cuidadoras e uma pediatra voluntária.",
    cidade: "Cuiabá",
    estado: "MT",
    site: "www.arcoirisabrigo.org.br",
    email: "abrigo@arcoirisabrigo.org.br",
    fundacao: 2010,
    atendidos: "20 crianças acolhidas",
    entrega: "Av. do CPA, 2000 - Centro Político. Todos os dias, das 8h às 18h.",
    necessidades: [
      { categoria: "higiene", nome: "Fraldas", detalhe: "Tamanhos P, M e G", atual: 300, meta: 800 },
      { categoria: "alimentos", nome: "Leite e papinhas", detalhe: "Leite em pó infantil", atual: 40, meta: 100 },
      { categoria: "roupas", nome: "Roupas de bebê", detalhe: "0 a 2 anos", atual: 60, meta: 100 }
    ],
    campanhasAnteriores: [
      { nome: "Chá de Fraldas Gigante", data: "Agosto de 2025", resultado: "9 mil fraldas" },
      { nome: "Quarto dos Bebês", data: "Março de 2025", resultado: "8 berços novos" }
    ]
  },
  {
    id: 23,
    nome: "Associação Ribeirinha Vida Nova",
    tipo: "ONG",
    categorias: ["escolares", "alimentos"],
    descricao: "Educação e merenda para crianças ribeirinhas.",
    sobre: "Mantemos 3 escolinhas flutuantes no Rio Madeira, onde as crianças estudam e recebem merenda. Os professores viajam de barco toda segunda-feira.",
    cidade: "Porto Velho",
    estado: "RO",
    site: "www.vidanovaribeirinha.org.br",
    email: "escolas@vidanovaribeirinha.org.br",
    fundacao: 2016,
    atendidos: "140 alunos",
    entrega: "Rua Dom Pedro II, 600 - Centro. Segunda a sexta, das 8h às 12h.",
    necessidades: [
      { categoria: "escolares", nome: "Kits escolares", detalhe: "Caderno, lápis, borracha", atual: 50, meta: 140 },
      { categoria: "alimentos", nome: "Merenda", detalhe: "Leite, biscoito, farinha", atual: 35, meta: 90 }
    ],
    campanhasAnteriores: [
      { nome: "Barco Escola", data: "Março de 2025", resultado: "Compra de 1 barco novo" },
      { nome: "Merenda Garantida", data: "Setembro de 2025", resultado: "Merenda paga até dezembro" }
    ]
  },
  {
    id: 24,
    nome: "Centro de Caridade Pão da Partilha",
    tipo: "Centro de Caridade",
    categorias: ["alimentos"],
    descricao: "Padaria comunitária que doa pães todas as manhãs.",
    sobre: "Nossa padaria comunitária é tocada por voluntários e forma jovens como padeiros. Metade da produção é vendida a preço baixo e a outra metade é doada para famílias cadastradas.",
    cidade: "Maceió",
    estado: "AL",
    site: "www.paodapartilha.org.br",
    email: "padaria@paodapartilha.org.br",
    fundacao: 2019,
    atendidos: "1.000 pães por dia",
    entrega: "Rua do Comércio, 77 - Jaraguá. Segunda a sábado, das 5h às 10h.",
    necessidades: [
      { categoria: "alimentos", nome: "Farinha de trigo", detalhe: "Pacotes de 5 kg", atual: 80, meta: 200 },
      { categoria: "alimentos", nome: "Leite e manteiga", detalhe: "Para a produção", atual: 20, meta: 60 }
    ],
    campanhasAnteriores: [
      { nome: "Forno Novo", data: "Junho de 2025", resultado: "Compra de forno industrial" },
      { nome: "Padeiro do Futuro", data: "2025", resultado: "30 jovens formados" }
    ]
  },
  {
    id: 25,
    nome: "Instituto Mulheres que Florescem",
    tipo: "Instituição Social",
    categorias: ["higiene", "roupas"],
    descricao: "Dignidade menstrual e geração de renda para mulheres.",
    sobre: "Distribuímos absorventes para meninas de escolas públicas e ensinamos costura para mulheres que querem ter a própria renda. As peças feitas nas oficinas são vendidas em feiras.",
    cidade: "Campo Grande",
    estado: "MS",
    site: "www.mulheresqueflorescem.org.br",
    email: "contato@mulheresqueflorescem.org.br",
    fundacao: 2021,
    atendidos: "900 meninas e mulheres",
    entrega: "Rua 14 de Julho, 1500 - Centro. Terça a sexta, das 9h às 17h.",
    necessidades: [
      { categoria: "higiene", nome: "Absorventes", detalhe: "Pacotes fechados", atual: 400, meta: 1000 },
      { categoria: "roupas", nome: "Tecidos e linhas", detalhe: "Para as oficinas de costura", atual: 15, meta: 50 }
    ],
    campanhasAnteriores: [
      { nome: "Nenhuma Menina Sem Absorvente", data: "Março de 2025", resultado: "12 mil pacotes" },
      { nome: "Feira das Costureiras", data: "Novembro de 2025", resultado: "R$ 15 mil para as artesãs" }
    ]
  },
  {
    id: 26,
    nome: "Banco de Alimentos Mesa Farta",
    tipo: "Centro de Caridade",
    categorias: ["alimentos"],
    descricao: "Recolhe alimentos que seriam desperdiçados e repassa para entidades.",
    sobre: "Buscamos em feiras e mercados os alimentos que não seriam vendidos, mas ainda estão bons para consumo, e repassamos para creches, abrigos e cozinhas comunitárias de Aracaju.",
    cidade: "Aracaju",
    estado: "SE",
    site: "www.mesafarta.org.br",
    email: "banco@mesafarta.org.br",
    fundacao: 2015,
    atendidos: "40 entidades parceiras",
    entrega: "Av. Augusto Franco, 3000 - Siqueira Campos. Segunda a sexta, das 6h às 14h.",
    necessidades: [
      { categoria: "alimentos", nome: "Alimentos não perecíveis", detalhe: "Qualquer quantidade", atual: 500, meta: 1500 },
      { categoria: "outros", nome: "Caixas térmicas", detalhe: "Para transporte", atual: 6, meta: 20 }
    ],
    campanhasAnteriores: [
      { nome: "Desperdício Zero", data: "2025", resultado: "180 toneladas reaproveitadas" },
      { nome: "Feira Solidária", data: "Agosto de 2025", resultado: "25 feirantes parceiros novos" }
    ]
  }
];


// ---------- Histórico de doações (exemplo para mostrar o sistema) ----------
let doacoesPadrao = [
  { categoria: "Higiene", instituicao: "Campanha SOS Caxias do Sul", descricao: "20 kits de higiene", data: "27/11/2026", status: "Em andamento" },
  { categoria: "Alimentos", instituicao: "Cozinha Comunitária Prato Cheio", descricao: "15 kg de arroz e 10 kg de feijão", data: "24/11/2026", status: "Em andamento" },
  { categoria: "Roupas", instituicao: "Campanha Agasalho Solidário", descricao: "8 casacos e 5 cobertores", data: "21/11/2026", status: "Em andamento" },
  { categoria: "Escolares", instituicao: "Biblioteca Comunitária Letras do Bairro", descricao: "30 livros infantis", data: "18/11/2026", status: "Entregue" },
  { categoria: "Alimentos", instituicao: "Instituto Bem Viver", descricao: "12 litros de leite", data: "14/11/2026", status: "Entregue" },
  { categoria: "Higiene", instituicao: "Abrigo Esperança Viva", descricao: "Fraldas infantis - pedido encerrado pela instituição", data: "09/11/2026", status: "Cancelada" },
  { categoria: "Roupas", instituicao: "Lar Infantil Luz do Amanhã", descricao: "15 peças de roupa infantil", data: "03/11/2026", status: "Entregue" },
  { categoria: "Alimentos", instituicao: "ONG Mãos que Ajudam", descricao: "2 cestas básicas", data: "28/10/2026", status: "Entregue" },
  { categoria: "Escolares", instituicao: "Instituto Semear Futuro", descricao: "50 cadernos e 40 lápis", data: "20/10/2026", status: "Entregue" },
  { categoria: "Higiene", instituicao: "Campanha SOS Enchentes", descricao: "Sabonetes e pastas de dente - cancelada por você", data: "14/10/2026", status: "Cancelada" },
  { categoria: "Outros", instituicao: "Projeto ARCA", descricao: "20 kg de ração para cães", data: "06/10/2026", status: "Entregue" },
  { categoria: "Alimentos", instituicao: "Lar dos Idosos Bem-Querer", descricao: "Leite e biscoitos sem açúcar", data: "30/09/2026", status: "Entregue" },
  { categoria: "Roupas", instituicao: "Associação Recomeçar", descricao: "Retirada não disponível na sua região", data: "22/09/2026", status: "Cancelada" },
  { categoria: "Escolares", instituicao: "Escola Semear", descricao: "10 mochilas", data: "15/09/2026", status: "Entregue" },
  { categoria: "Higiene", instituicao: "Casa de Apoio Acolher", descricao: "Absorventes e escovas de dente", data: "02/09/2026", status: "Entregue" },
  { categoria: "Alimentos", instituicao: "Projeto Ponte Solidária", descricao: "5 kg de macarrão e molho de tomate", data: "19/08/2026", status: "Entregue" },
  { categoria: "Roupas", instituicao: "Projeto Aconchego", descricao: "6 cobertores", data: "05/08/2026", status: "Entregue" },
  { categoria: "Alimentos", instituicao: "Orfanato Santa Menefreda", descricao: "Instituição sem espaço para guardar no momento", data: "21/07/2026", status: "Cancelada" }
];


// ---------- Notificações ----------
// grupo: usado para esconder pelas Configurações
let notificacoes = [
  { id: 1, tipo: "sucesso", grupo: "notifEmergencia", titulo: "Emergência em Caxias do Sul encerrada",
    texto: "A crise em Caxias do Sul foi resolvida e a emergência em doações foi encerrada no momento. Obrigado a todos que ajudaram!",
    data: "Hoje, 10:42", link: "" },
  { id: 2, tipo: "local", grupo: "notifPerto", titulo: "Instituições perto de você precisam de ajuda",
    texto: "Encontramos 4 instituições na sua região com pedidos de doação em aberto.",
    data: "Hoje, 08:15", link: "busca.html" },
  { id: 3, tipo: "emergencia", grupo: "notifEmergencia", titulo: "Nova campanha emergencial: frio intenso",
    texto: "A Campanha Agasalho Solidário precisa de casacos e cobertores com urgência.",
    data: "Ontem, 19:30", link: "busca.html?categoria=roupas" },
  { id: 4, tipo: "info", grupo: "notifDoacoes", titulo: "Sua doação está a caminho",
    texto: "A Cozinha Comunitária Prato Cheio está aguardando a entrega dos seus alimentos.",
    data: "Ontem, 14:05", link: "minhas-doacoes.html" },
  { id: 5, tipo: "local", grupo: "notifPerto", titulo: "Escola perto de você precisa de material escolar",
    texto: "A Escola Semear está com 35% da meta de cadernos, lápis e mochilas.",
    data: "26/11/2026", link: "instituicao.html?id=7" },
  { id: 6, tipo: "sucesso", grupo: "notifDoacoes", titulo: "Doação entregue!",
    texto: "A Biblioteca Comunitária Letras do Bairro recebeu seus 30 livros infantis.",
    data: "18/11/2026", link: "minhas-doacoes.html" },
  { id: 7, tipo: "sucesso", grupo: "notifEmergencia", titulo: "Meta atingida",
    texto: "O Lar Infantil Luz do Amanhã alcançou 100% da meta de leite. Valeu pela ajuda!",
    data: "15/11/2026", link: "instituicao.html?id=2" },
  { id: 8, tipo: "cancelada", grupo: "notifDoacoes", titulo: "Doação cancelada",
    texto: "O Abrigo Esperança Viva encerrou o pedido de fraldas infantis, por isso sua doação foi cancelada.",
    data: "09/11/2026", link: "minhas-doacoes.html" },
  { id: 9, tipo: "info", grupo: "geral", titulo: "Bem-vindo(a) ao Elos!",
    texto: "Complete seus dados em Configurações para receber sugestões de instituições perto de você.",
    data: "01/11/2026", link: "configuracoes.html" }
];
