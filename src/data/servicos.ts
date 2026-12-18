export interface Servico {
  slug: string;
  nome: string;
  title: string;
  description: string;
  h1: string;
  foto: string;
  resumo: string;
  oQueE: string[];
  quando: string[];
  como: string[];
  entregue: string[];
  faq: { pergunta: string; resposta: string }[];
  blog: { href: string; titulo: string }[];
}

export const servicos: Servico[] = [
  {
    slug: "sondagem-spt",
    nome: "Sondagem SPT",
    title: "Sondagem SPT de Solo no Vale do Paraíba | Tradosondas",
    description: "Empresa de sondagem SPT no Vale do Paraíba e em todo o Sudeste: resistência do solo metro a metro, perfil das camadas e nível de água, com laudo conforme a ABNT NBR 6484.",
    h1: "Sondagem SPT: resistência do solo para projetar a fundação",
    foto: "g25",
    resumo: "O ensaio mais exigido na construção civil: resistência do solo metro a metro, perfil das camadas e posição do lençol freático.",
    oQueE: [
      "A sondagem SPT (Standard Penetration Test) é o ensaio de investigação do subsolo mais usado no Brasil para projeto de fundações. Ela mede, metro a metro, a resistência do solo à penetração de um amostrador padrão, identificando as camadas do terreno e a posição do lençol freático.",
      "É a partir do índice de resistência obtido no SPT que o engenheiro de fundações decide entre fundação rasa, como sapata e radier, ou fundação profunda, como estacas, dimensionando cada elemento com dados reais do terreno e não com estimativas."
    ],
    quando: [
      "Antes de projetar a fundação de residências, edifícios, galpões, loteamentos e obras comerciais ou industriais.",
      "Quando a prefeitura, o banco financiador ou o projetista estrutural exigem laudo de sondagem para aprovação do projeto.",
      "Em terrenos de várzea, áreas aterradas ou com histórico de recalque em construções vizinhas, situações comuns no Vale do Paraíba.",
      "Para ampliar ou reformar uma edificação existente, verificando se o solo suporta a nova carga."
    ],
    como: [
      "A equipe mobiliza tripé, hastes e martelo de cravação para o terreno e posiciona os furos conforme a planta de locação definida para a obra.",
      "A perfuração avança com revestimento e circulação de água quando necessário, e a cada metro é executado o ensaio de penetração, registrando o número de golpes e coletando amostras do solo.",
      "Ao final de cada furo, mede-se o nível de água e registram-se as profundidades das camadas encontradas, seguindo o procedimento da ABNT NBR 6484."
    ],
    entregue: [
      "Relatório técnico com o perfil geológico de cada furo, camada por camada.",
      "Índices de resistência SPT metro a metro e classificação do solo encontrado.",
      "Posição do lençol freático e observações de campo relevantes para o projeto.",
      "Planta de locação dos furos executados no terreno."
    ],
    faq: [
      { pergunta: "Quantos furos de sondagem SPT a minha obra precisa?", resposta: "Depende da área de projeção da edificação e da norma aplicável. Como referência geral, a ABNT NBR 8036 orienta a quantidade mínima de furos conforme a área construída. Envie a planta ou as medidas do terreno pelo WhatsApp que a equipe avalia o caso." },
      { pergunta: "A sondagem SPT encontra rocha?", resposta: "O SPT investiga o solo até onde o amostrador consegue penetrar. Quando o terreno atinge rocha ou material muito resistente, o ensaio indica a recusa e pode ser necessário complementar com sondagem rotativa ou mista para caracterizar o maciço." },
      { pergunta: "O laudo da sondagem SPT serve para financiamento e aprovação na prefeitura?", resposta: "Sim. O relatório é emitido conforme a ABNT NBR 6484, formato aceito por projetistas, prefeituras e instituições financiadoras para análise do projeto de fundações." }
    ],
    blog: [
      { href: "/blog/quanto-custa-sondagem-de-solo-spt/", titulo: "Quanto custa uma sondagem de solo SPT e o que influencia o preço" },
      { href: "/blog/quantos-furos-de-sondagem-sao-necessarios/", titulo: "Quantos furos de sondagem de solo são necessários para uma obra" },
      { href: "/blog/sondagem-spt-rotativa-trado-diferenca/", titulo: "Sondagem de solo SPT, rotativa ou a trado: qual a diferença" }
    ]
  },
  {
    slug: "sondagem-rotativa",
    nome: "Sondagem rotativa",
    title: "Sondagem Rotativa em Rocha | Tradosondas Geotecnia",
    description: "Sondagem rotativa em rocha com extração de testemunhos no Vale do Paraíba e em todo o Sudeste, para fundações profundas, contenções e obras de maior porte.",
    h1: "Sondagem rotativa em rocha com extração de testemunhos",
    foto: "g40",
    resumo: "Investigação do maciço rochoso com extração de testemunhos para obras que atingem rocha.",
    oQueE: [
      "A sondagem rotativa é o método de investigação usado quando o terreno atinge rocha. Com uma coroa diamantada e rotação, o equipamento perfura o maciço e extrai testemunhos, amostras cilíndricas da rocha que permitem avaliar sua qualidade, fraturamento e resistência.",
      "É o ensaio que responde se a rocha encontrada é sã o bastante para apoiar a fundação ou se está alterada e fraturada a ponto de exigir aprofundamento das estacas ou outro tratamento."
    ],
    quando: [
      "Quando a sondagem SPT atinge recusa em material rochoso e o projeto precisa conhecer a rocha abaixo desse ponto.",
      "Em fundações profundas, contenções, pontes, obras de infraestrutura e empreendimentos de maior porte.",
      "Em terrenos de encosta e áreas de serra, como trechos do Litoral Norte, onde a rocha aparece rasa e de forma irregular.",
      "Para verificar a espessura e a qualidade de camadas rochosas antes da escavação ou do desmonte."
    ],
    como: [
      "O equipamento de perfuração rotativa é instalado sobre o ponto definido e a perfuração avança com coroas diamantadas e circulação de água.",
      "Os testemunhos são retirados em manobras sucessivas, acondicionados em caixas próprias e identificados por profundidade.",
      "Em campo registram-se recuperação do testemunho, fraturas e alterações da rocha, dados que compõem o perfil geológico do furo."
    ],
    entregue: [
      "Relatório com o perfil do maciço rochoso por furo, incluindo grau de alteração e fraturamento.",
      "Registro fotográfico e descrição dos testemunhos extraídos.",
      "Índices de qualidade da rocha obtidos em campo, como a recuperação dos testemunhos.",
      "Informações para o projetista definir cota de apoio e profundidade das fundações."
    ],
    faq: [
      { pergunta: "Qual a diferença entre sondagem rotativa e sondagem SPT?", resposta: "O SPT mede a resistência do solo com cravação de amostrador e para quando encontra material muito resistente. A rotativa perfura a rocha com coroa diamantada e extrai testemunhos, caracterizando o maciço abaixo do ponto de recusa do SPT." },
      { pergunta: "Quando a sondagem rotativa é realmente necessária?", resposta: "Quando o projeto depende das características da rocha: fundações apoiadas em rocha, contenções, obras pesadas ou terrenos onde a rocha aparece rasa e irregular. Nem toda obra precisa; a avaliação é feita a partir do resultado do SPT e do tipo de estrutura." },
      { pergunta: "Os testemunhos da sondagem rotativa são guardados?", resposta: "Os testemunhos são acondicionados em caixas identificadas por furo e profundidade e fotografados para o relatório. A guarda e a destinação das caixas são combinadas com o cliente ao final do serviço." }
    ],
    blog: [
      { href: "/blog/sondagem-spt-rotativa-trado-diferenca/", titulo: "Sondagem de solo SPT, rotativa ou a trado: qual a diferença" },
      { href: "/blog/quantos-furos-de-sondagem-sao-necessarios/", titulo: "Quantos furos de sondagem de solo são necessários para uma obra" }
    ]
  },
  {
    slug: "sondagem-mista",
    nome: "Sondagem mista",
    title: "Sondagem Mista SPT e Rotativa | Tradosondas",
    description: "Sondagem mista com SPT no solo e rotativa na rocha, no mesmo furo, para perfil completo do terreno no Vale do Paraíba e em todo o Sudeste.",
    h1: "Sondagem mista: SPT no solo e rotativa na rocha, no mesmo furo",
    foto: "g29",
    resumo: "Perfil completo do terreno: SPT nas camadas de solo e rotativa ao atingir a rocha, sem trocar de furo.",
    oQueE: [
      "A sondagem mista combina os dois métodos no mesmo furo: começa com o ensaio SPT nas camadas de solo e, ao atingir a rocha, continua com perfuração rotativa e extração de testemunhos.",
      "O resultado é o perfil completo do terreno em um único ponto, do solo superficial até o maciço rochoso, sem a incerteza de correlacionar furos diferentes executados em locais distintos."
    ],
    quando: [
      "Em terrenos onde se espera solo sobre rocha em profundidade moderada, situação frequente em encostas e áreas de transição geológica.",
      "Em obras de maior porte, como edifícios, galpões industriais, contenções e infraestrutura, em que o projetista precisa do perfil inteiro.",
      "Quando o SPT isolado atinge recusa cedo demais e deixa dúvida se aquilo é rocha sã, matacão ou camada muito resistente.",
      "Para definir a cota de apoio de estacas que atravessam o solo e se apoiam na rocha."
    ],
    como: [
      "O furo é iniciado com o procedimento SPT, medindo a resistência do solo metro a metro e coletando amostras.",
      "Ao atingir material rochoso, troca-se o sistema para perfuração rotativa com coroa diamantada, mantendo o mesmo eixo do furo.",
      "Os testemunhos de rocha são extraídos, acondicionados e descritos, completando o perfil até a profundidade definida para o projeto."
    ],
    entregue: [
      "Relatório único com o perfil completo: camadas de solo com índices SPT e maciço rochoso descrito.",
      "Posição do lençol freático e da transição solo-rocha em cada furo.",
      "Registro dos testemunhos e da qualidade da rocha encontrada.",
      "Base completa para o projetista comparar fundação rasa, estacas no solo ou apoio em rocha."
    ],
    faq: [
      { pergunta: "Sondagem mista é mais cara que só o SPT?", resposta: "Ela envolve dois sistemas de perfuração no mesmo furo, então o custo por metro é maior que o do SPT isolado. Em compensação, evita uma segunda mobilização e entrega o perfil completo de uma vez. O orçamento é avaliado conforme profundidade e quantidade de furos." },
      { pergunta: "Como sei se preciso de sondagem mista ou só SPT?", resposta: "Se há indício de rocha rasa no terreno, obras vizinhas com recusa precoce no SPT ou estrutura pesada, a mista costuma ser indicada. Na dúvida, a equipe avalia o endereço, o tipo de obra e o histórico da região antes de orçar." },
      { pergunta: "A sondagem mista substitui a rotativa separada?", resposta: "Na maioria dos casos, sim: ela entrega o solo e a rocha no mesmo furo. A rotativa isolada fica para quando o interesse é exclusivamente o maciço, como em estudos específicos de rocha." }
    ],
    blog: [
      { href: "/blog/sondagem-spt-rotativa-trado-diferenca/", titulo: "Sondagem de solo SPT, rotativa ou a trado: qual a diferença" },
      { href: "/blog/quanto-custa-sondagem-de-solo-spt/", titulo: "Quanto custa uma sondagem de solo SPT e o que influencia o preço" }
    ]
  },
  {
    slug: "sondagem-a-trado",
    nome: "Sondagem a trado",
    title: "Empresa de Sondagem a Trado | Tradosondas",
    description: "Sondagem a trado para coleta de amostras e investigação inicial em terrenos com acesso restrito, lotes pequenos e áreas já construídas, no Vale do Paraíba e Sudeste.",
    h1: "Sondagem a trado para terrenos com acesso restrito",
    foto: "g19",
    resumo: "Coleta de amostras e investigação inicial em lotes pequenos, áreas construídas e acesso difícil.",
    oQueE: [
      "A sondagem a trado perfura o solo com uma broca helicoidal, manual ou mecanizada, coletando amostras das camadas atravessadas. É um método ágil de investigação inicial e de coleta de material para ensaios de laboratório.",
      "Por usar equipamento leve e compacto, o trado chega onde o tripé do SPT não entra: fundos de lote, corredores laterais, áreas internas e terrenos já edificados."
    ],
    quando: [
      "Em lotes pequenos ou com acesso estreito, onde não cabe o equipamento completo de sondagem SPT.",
      "Para coleta de amostras destinadas a ensaios de caracterização, compactação e controle tecnológico de terraplenagem.",
      "Na investigação inicial de áreas para loteamento, pavimentação e redes enterradas.",
      "Em verificações complementares de solo em obras já construídas, ampliações e regularizações."
    ],
    como: [
      "O trado é introduzido no solo por rotação, avançando por trechos e retirando o material de cada camada.",
      "As amostras são coletadas, identificadas por profundidade e acondicionadas para análise e registro.",
      "Registram-se a descrição do solo, mudanças de camada e eventual presença de água no furo."
    ],
    entregue: [
      "Relatório com a descrição das camadas encontradas e as profundidades de cada uma.",
      "Amostras identificadas para ensaios complementares, quando solicitados.",
      "Registro da presença de água e de materiais estranhos no subsolo, como aterros e entulho.",
      "Orientação sobre a necessidade de investigação complementar com SPT, quando o caso pede."
    ],
    faq: [
      { pergunta: "A sondagem a trado substitui a sondagem SPT?", resposta: "Não para projeto de fundações. O trado descreve e coleta amostras, mas não mede a resistência do solo como o SPT. Ele é indicado para investigação inicial, coleta para ensaios e locais sem acesso ao equipamento de SPT." },
      { pergunta: "Até que profundidade a sondagem a trado alcança?", resposta: "Depende do tipo de solo e do equipamento: em solos moles avança bem, mas encontra limite em camadas muito resistentes, pedregulhos ou abaixo do lençol freático. A profundidade viável é avaliada conforme o terreno." },
      { pergunta: "Dá para fazer sondagem a trado dentro de uma construção existente?", resposta: "Sim, essa é uma das principais aplicações do método. O equipamento compacto permite investigar o solo em áreas internas, garagens e fundos de lote sem demolições extensas." }
    ],
    blog: [
      { href: "/blog/sondagem-spt-rotativa-trado-diferenca/", titulo: "Sondagem de solo SPT, rotativa ou a trado: qual a diferença" },
      { href: "/blog/quantos-furos-de-sondagem-sao-necessarios/", titulo: "Quantos furos de sondagem de solo são necessários para uma obra" }
    ]
  },
  {
    slug: "poco-de-monitoramento",
    nome: "Poço de monitoramento",
    title: "Instalação de Poço de Monitoramento | Tradosondas",
    description: "Instalação de poço de monitoramento de águas subterrâneas para controle ambiental em indústrias, postos e áreas contaminadas, no Vale do Paraíba e em todo o Sudeste.",
    h1: "Poço de monitoramento de águas subterrâneas",
    foto: "g39",
    resumo: "Instalação para controle ambiental e monitoramento da qualidade das águas subterrâneas.",
    oQueE: [
      "O poço de monitoramento é uma estrutura instalada no subsolo para acompanhar a qualidade e o nível das águas subterrâneas ao longo do tempo. Ele permite coletar amostras de água do lençol freático de forma representativa, sem contaminação da superfície.",
      "É peça central de estudos e remediações ambientais: com os poços instalados nos pontos certos, identifica-se se há contaminação, para onde ela se desloca e se as medidas de controle estão funcionando."
    ],
    quando: [
      "Em postos de combustível, indústrias, transportadoras e atividades com potencial de contaminação do solo e da água.",
      "Quando o órgão ambiental exige investigação ou monitoramento de área contaminada para licenciamento.",
      "Na avaliação ambiental de terrenos para compra, venda ou mudança de uso, especialmente com histórico industrial.",
      "No acompanhamento de remediação, para comprovar a evolução da qualidade da água subterrânea."
    ],
    como: [
      "Perfura-se o furo até a profundidade definida pelo estudo hidrogeológico, atravessando a zona do lençol freático.",
      "Instala-se o tubo de revestimento com seção filtrante na profundidade de interesse, pré-filtro de areia selecionada e selo sanitário próximo à superfície.",
      "O poço é desenvolvido, protegido com tampa e caixa de proteção, e identificado para as campanhas de amostragem."
    ],
    entregue: [
      "Poço instalado e desenvolvido, pronto para coleta de amostras de água subterrânea.",
      "Perfil construtivo do poço, com profundidades, materiais e seção filtrante.",
      "Registro da perfuração e das camadas atravessadas durante a instalação.",
      "Identificação do ponto para as campanhas de monitoramento seguintes."
    ],
    faq: [
      { pergunta: "Quem define quantos poços de monitoramento são necessários?", resposta: "A quantidade e a posição dos poços vêm do estudo ambiental da área, considerando a direção do fluxo da água subterrânea e as fontes potenciais de contaminação. A Tradosondas executa a instalação conforme o projeto definido." },
      { pergunta: "Poço de monitoramento é o mesmo que poço artesiano?", resposta: "Não. O poço artesiano capta água para uso. O poço de monitoramento tem diâmetro menor, seção filtrante em profundidade específica e serve apenas para coleta de amostras e medição de nível, sem consumo da água." },
      { pergunta: "O poço de monitoramento precisa de manutenção?", resposta: "Sim. Ele deve ser mantido íntegro, com tampa e proteção, e passar por desenvolvimento e limpeza periódicos para que as amostras continuem representativas ao longo das campanhas." }
    ],
    blog: [
      { href: "/blog/poco-de-monitoramento-e-piezometro/", titulo: "Poço de monitoramento e piezômetro na sondagem de solo: quando são exigidos" }
    ]
  },
  {
    slug: "piezometro",
    nome: "Piezômetro",
    title: "Instalação de Piezômetro | Tradosondas Geotecnia",
    description: "Instalação de piezômetro para medir a pressão e o nível da água no solo em obras, contenções, escavações e monitoramento ambiental, no Vale do Paraíba e Sudeste.",
    h1: "Piezômetro: medição do nível e da pressão da água no solo",
    foto: "g44",
    resumo: "Instrumento para acompanhar nível e pressão da água subterrânea em obras e áreas monitoradas.",
    oQueE: [
      "O piezômetro é um instrumento instalado no subsolo para medir o nível e a pressão da água nos poros do solo em uma profundidade específica. Diferente do poço de monitoramento, voltado à qualidade da água, o piezômetro responde como a água se comporta e com que pressão ela atua sobre a obra.",
      "Essa informação é decisiva em escavações, contenções, barragens, aterros e fundações abaixo do lençol freático, onde a pressão da água influencia diretamente a estabilidade."
    ],
    quando: [
      "Em escavações profundas e contenções, para acompanhar a pressão da água atrás da estrutura.",
      "Em obras com rebaixamento de lençol freático, verificando se o nível está sob controle.",
      "No monitoramento de aterros, taludes e áreas com risco de instabilidade associada à água.",
      "Em estudos hidrogeológicos e ambientais que precisam da variação do nível da água ao longo do tempo."
    ],
    como: [
      "Perfura-se o furo até a profundidade de interesse definida pelo projeto de instrumentação.",
      "Instala-se o tubo piezométrico com trecho filtrante na cota desejada, envolvido por pré-filtro e selado acima para isolar a medição naquela profundidade.",
      "O instrumento é protegido na superfície e identificado, ficando pronto para leituras periódicas de nível."
    ],
    entregue: [
      "Piezômetro instalado na profundidade definida, pronto para leituras de nível e pressão.",
      "Perfil construtivo com cota do trecho filtrante e materiais empregados.",
      "Registro da instalação e das camadas atravessadas na perfuração.",
      "Identificação do ponto para o plano de monitoramento da obra."
    ],
    faq: [
      { pergunta: "Qual a diferença entre piezômetro e poço de monitoramento?", resposta: "O poço de monitoramento coleta amostras para analisar a qualidade da água subterrânea. O piezômetro mede nível e pressão da água em uma profundidade específica, informação usada para estabilidade de escavações, contenções e aterros." },
      { pergunta: "Com que frequência o piezômetro deve ser lido?", resposta: "Depende do plano de monitoramento da obra: em escavações ativas as leituras costumam ser frequentes, enquanto em acompanhamentos de longo prazo são espaçadas. A periodicidade é definida pelo responsável técnico do projeto." },
      { pergunta: "Um único piezômetro resolve o monitoramento da obra?", resposta: "Raramente. Como a pressão da água varia por profundidade e por posição no terreno, o projeto de instrumentação normalmente distribui vários piezômetros em cotas e pontos diferentes." }
    ],
    blog: [
      { href: "/blog/poco-de-monitoramento-e-piezometro/", titulo: "Poço de monitoramento e piezômetro na sondagem de solo: quando são exigidos" }
    ]
  },
  {
    slug: "relatorio-de-sondagem",
    nome: "Relatório de sondagem",
    title: "Relatório e Laudo de Sondagem de Solo | Tradosondas",
    description: "Relatório técnico de sondagem de solo com perfil geológico, índices de resistência e nível de água, conforme a ABNT NBR 6484, pronto para projeto e aprovação.",
    h1: "Relatório de sondagem: o laudo que o projeto de fundação exige",
    foto: "g12",
    resumo: "Laudo técnico com perfil geológico, resistência e nível de água, pronto para cálculo e aprovação.",
    oQueE: [
      "O relatório de sondagem é o documento que consolida tudo o que foi encontrado em campo: perfil das camadas do solo, índices de resistência, posição do lençol freático e planta de locação dos furos.",
      "É esse laudo que o engenheiro de fundações usa para dimensionar sapatas, radier ou estacas, e que prefeituras e bancos pedem para aprovar e financiar a obra. Sem ele, o projeto trabalha com suposições sobre o terreno."
    ],
    quando: [
      "Em toda obra que precisa de projeto de fundações, do lote residencial ao galpão industrial.",
      "Quando a aprovação do projeto, o financiamento ou o seguro da obra exigem comprovação da investigação do solo.",
      "Para comparar alternativas de fundação com base em dados, evitando tanto o superdimensionamento quanto o risco de recalque.",
      "Na compra de terreno para empreendimento, como parte da análise de viabilidade técnica."
    ],
    como: [
      "Os dados de campo de cada furo, golpes, amostras, camadas e nível de água, são organizados e conferidos pela equipe técnica.",
      "As amostras coletadas são descritas e classificadas, compondo o perfil geológico de cada ponto investigado.",
      "O relatório é emitido conforme a ABNT NBR 6484, com os perfis individuais, a planta de locação e as observações relevantes para o projetista."
    ],
    entregue: [
      "Perfil geológico individual de cada furo executado, camada por camada.",
      "Índices de resistência do solo e classificação dos materiais encontrados.",
      "Nível do lençol freático medido e planta de locação dos furos.",
      "Documento formatado para uso direto pelo projetista de fundações e para aprovação."
    ],
    faq: [
      { pergunta: "O relatório de sondagem já diz qual fundação devo usar?", resposta: "O relatório entrega os dados do terreno; a escolha e o dimensionamento da fundação são do engenheiro projetista, que cruza o laudo com as cargas da estrutura. Um bom relatório é o que permite essa decisão com segurança e economia." },
      { pergunta: "Posso aproveitar um relatório de sondagem antigo do terreno?", resposta: "Com cautela. Se o terreno foi aterrado, escavado ou o entorno mudou, os dados antigos podem não representar mais a situação atual. O projetista avalia se o laudo existente ainda é válido para a nova obra." },
      { pergunta: "O laudo segue alguma norma técnica?", resposta: "Sim. A execução e a apresentação seguem a ABNT NBR 6484, que trata das sondagens de simples reconhecimento com SPT, referência aceita por projetistas, prefeituras e instituições financiadoras." }
    ],
    blog: [
      { href: "/blog/quantos-furos-de-sondagem-sao-necessarios/", titulo: "Quantos furos de sondagem de solo são necessários para uma obra" },
      { href: "/blog/quanto-custa-sondagem-de-solo-spt/", titulo: "Quanto custa uma sondagem de solo SPT e o que influencia o preço" }
    ]
  },
  {
    slug: "ensaio-de-solo",
    nome: "Ensaio de solo",
    title: "Ensaio de Solo e Caracterização Geotécnica | Tradosondas",
    description: "Ensaios e caracterização do solo para projeto de fundação, contenção, pavimentação e terraplenagem, no Vale do Paraíba e em todo o Sudeste.",
    h1: "Ensaio de solo: caracterização para fundação, contenção e terraplenagem",
    foto: "g14",
    resumo: "Ensaios e caracterização do solo para subsidiar projeto de fundação, contenção, pavimentação e terraplenagem.",
    oQueE: [
      "O ensaio de solo reúne as análises que caracterizam o material encontrado no terreno: tipo de solo, granulometria, umidade, limites de consistência e comportamento quando compactado. São esses dados que transformam a amostra coletada em campo em informação de projeto.",
      "Combinado à sondagem, o ensaio mostra não apenas onde estão as camadas e qual a resistência de cada uma, mas também como o solo se comporta sob carga, em contato com a água e quando usado como aterro ou base de pavimentação."
    ],
    quando: [
      "Quando o projetista de fundações ou contenções precisa de parâmetros do solo além do índice de resistência da sondagem.",
      "Em obras de terraplenagem e pavimentação, para verificar se o material do terreno ou da jazida atende ao especificado em projeto.",
      "No controle tecnológico de aterros compactados, conferindo umidade e grau de compactação das camadas executadas.",
      "Em loteamentos e obras de infraestrutura, na caracterização dos solos das áreas de corte e aterro."
    ],
    como: [
      "As amostras são coletadas em campo durante a sondagem ou por coleta específica nos pontos definidos para a obra, identificadas por local e profundidade.",
      "Em laboratório, executam-se os ensaios de caracterização solicitados, como granulometria, limites de liquidez e plasticidade, umidade natural e compactação, conforme a necessidade do projeto.",
      "Os resultados são organizados em relatório, relacionando cada amostra ao ponto e à profundidade de origem, para uso direto pelo projetista."
    ],
    entregue: [
      "Relatório com os resultados dos ensaios executados, por amostra e profundidade.",
      "Classificação e caracterização do solo encontrado em cada ponto coletado.",
      "Parâmetros de compactação e umidade para orientação da terraplenagem, quando solicitados.",
      "Dados complementares ao relatório de sondagem para o projeto de fundação, contenção ou pavimentação."
    ],
    faq: [
      { pergunta: "Ensaio de solo substitui a sondagem?", resposta: "Não. A sondagem investiga o perfil do terreno e a resistência das camadas em profundidade. O ensaio de solo caracteriza o material coletado. Os dois se complementam: a sondagem mostra onde está cada camada e o ensaio detalha como esse solo se comporta." },
      { pergunta: "Quais ensaios de solo são mais pedidos?", resposta: "Os mais comuns são granulometria, limites de liquidez e plasticidade, umidade natural e ensaio de compactação. A escolha depende da finalidade: fundação, contenção, pavimentação ou controle de aterro. A equipe orienta conforme o projeto." },
      { pergunta: "As amostras precisam ser coletadas pela Tradosondas?", resposta: "O ideal é que a coleta seja feita com identificação de ponto e profundidade, o que pode ocorrer durante a própria sondagem. Se você já tem amostras coletadas, envie as informações de origem para avaliação do que é possível ensaiar." }
    ],
    blog: [
      { href: "/blog/sondagem-spt-rotativa-trado-diferenca/", titulo: "Sondagem de solo SPT, rotativa ou a trado: qual a diferença" },
      { href: "/blog/quantos-furos-de-sondagem-sao-necessarios/", titulo: "Quantos furos de sondagem de solo são necessários para uma obra" }
    ]
  }
];
