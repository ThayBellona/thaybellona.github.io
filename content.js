/* ============================================================
   CONTEÚDO DO PORTFÓLIO
   Edite só este arquivo para trocar textos, projetos e artigos.
   ============================================================ */

const PORTFOLIO = {
  nome: "Thay Bellona",
  pronomes: "ela/delu",
  titulo: "Analista de Dados · Power BI · Desenvolvedora Web · Designer Gráfica",
  local: "",
  sistema: "ThayOS 98",

  sobre: [
    "Olá! Eu sou a Thay. 👋",
    "Sou desenvolvedora formada em Sistemas pelo IFAC e já trabalhei com dados no Tribunal de Justiça do Acre (TJAC), na área de estatística e produtividade, criando painéis, indicadores e previsões que ajudaram a guiar decisões. Minha especialidade é Power BI.",
    "Antes dos dados, vim do design gráfico, com CorelDraw, Photoshop e Illustrator, e do desenvolvimento front-end e web design, com destaque para a U-Tech, empresa júnior da U-Verse. Também me especializei em IoT, Arduino e Business Intelligence pelo IFAC.",
    "Na pesquisa, publiquei sobre análise de rádio FM com SDR e inteligência artificial (WebMedia 2026 · SBC) e sobre as barreiras que afastam mulheres da tecnologia (WIT 2026 · CSBC).",
    "Gosto de juntar criatividade e tecnologia para resolver problemas reais. Estou aberta a novos desafios: presencial, híbrido ou remoto.",
  ],

  // Agrupadas como um "Gerenciador de Dispositivos" no site.
  habilidades: {
    "Business Intelligence": ["Power BI ★ especialidade", "Qlik", "Looker Studio (Data Studio)", "ETL e modelagem de dados", "Storytelling com dados"],
    "Linguagens": ["R", "Python", "SQL", "PHP · microsserviços", "JavaScript", "C e C++"],
    "Web": ["HTML e CSS", "WordPress", "Web Design"],
    "Design": ["Photoshop", "Illustrator", "CorelDraw"],
    "Hardware": ["IoT e Arduino", "Robótica", "Realidade Virtual"],
  },

  conquistas: [
    "Selo Diamante · Prêmio CNJ de Qualidade (TJAC)",
    "Selo Ouro · Prêmio CNJ de Qualidade (TJAC)",
    "2º lugar · Desafio de Ideias do IFAC (IoT, automação e robótica)",
    "1º lugar · Viver Ciência Virtual 6º · Produção de Curta-Metragem (2020)",
    "3º lugar · Viver Ciência Virtual 6º · Inteligência Artificial (2020)",
    "20ª Olimpíada Brasileira de Astronomia e Astronáutica (2017)",
  ],

  formacao: "Sistemas para Internet · Instituto Federal do Acre (IFAC)",

  cursos: [
    "ENAP · Aplicação do Power BI para Aprimoramento da Gestão (40h)",
    "ENAP · Análise de Dados como Suporte à Tomada de Decisão (40h)",
    "IFAC · Eu Programo Robôs (200h)",
    "Senac Acre · Web Design (160h)",
    "MCTI · Operador de Computador (80h)",
    "N.A.V.E TECH · IA Aplicada aos Negócios, IoT, Mobile, Web, Lean Startup e Open Innovation (8 cursos de 20h)",
    "Sebrae · Credenciamento (30h)",
  ],


  experiencia: [
    {
      cargo: "Assessora Técnica em Análise de Dados",
      onde: "Tribunal de Justiça do Acre (TJAC)",
      periodo: "",
      descricao:
        "Estatística e produtividade: criei painéis interativos e relatórios estratégicos com Power BI, Qlik e Python/R, trabalhei com ETL e modelagem de dados e automatizei rotinas. Usei PHP e SQL em soluções de extração e integração de dados. Acompanhei os indicadores do Prêmio CNJ de Qualidade no ano em que o TJAC conquistou, pela primeira vez, o Selo Diamante.",
    },
    {
      cargo: "Estagiária em Dados",
      onde: "Tribunal de Justiça do Acre (TJAC)",
      periodo: "",
      descricao:
        "Monitoramento de metas e predição de resultados com Power BI. As projeções ajudaram a guiar as estratégias do Tribunal até o Selo Ouro no Prêmio CNJ de Qualidade.",
    },
    {
      cargo: "Web Designer",
      onde: "U:TECH · empresa júnior da U-Verse",
      periodo: "",
      descricao: "Desenvolvimento front-end e web design de sites para clientes, como o Bambuzini.com.br, e prática com WordPress.",
    },
    {
      cargo: "Operadora e Técnica de Realidade Virtual",
      onde: "Arena VR",
      periodo: "",
      descricao: "Operação e suporte técnico de ferramentas de realidade virtual.",
    },
    {
      cargo: "Designer Gráfica",
      onde: "Estágio e trabalho",
      periodo: "",
      descricao: "Projetos de design gráfico com CorelDraw, Photoshop e Illustrator.",
    },
  ],

  projetos: [
    {
      nome: "Tabby – Extrator de Tabelas BI",
      descricao:
        "Extensão para Chrome que extrai tabelas, matrizes, cartões e até os dados por trás de gráficos de painéis Power BI, em poucos cliques. Exporta para Excel, CSV, JSON e HTML e roda 100% no navegador, sem coletar dados. Gratuita e publicada na Chrome Web Store.",
      tags: ["JavaScript", "Chrome Extension", "Power BI", "Dados abertos"],
      destaque: true,
      recursos: [
        "Funciona com relatórios abertos direto, publicados na web ou incorporados em sites",
        "Exporta para Excel, CSV, JSON e HTML",
        "Números calculáveis (prontos pra fórmula) ou texto idêntico ao painel",
        "“Carregar o resto” para trazer todas as linhas de tabelas grandes",
        "“Onde está?” destaca de qual visual veio cada tabela",
        "Também lê tabelas HTML de outros sites",
        "Roda 100% no navegador, sem coletar seus dados",
      ],
      site: "https://thaybellona.github.io/tabby/",
      demo: "https://chromewebstore.google.com/detail/kopngbmbombajldpncdagbbmfnmffdog?utm_source=item-share-cb",
      codigo: "",
    },
    {
      nome: "Sistema SDR Inteligente",
      descricao:
        "Ferramenta de código aberto que capta rádio FM com receptores RTL-SDR de baixo custo, transcreve as falas com o Whisper e extrai padrões do discurso com PLN, tudo processado localmente. Os resultados viram painéis no Power BI: ondas de rádio transformadas em dados estruturados e auditáveis, com aplicação em OSINT e controle social.",
      tags: ["Power BI", "Python", "Whisper", "PLN", "RTL-SDR"],
      demo: "",
      codigo: "https://github.com/ThayBellona/Sistema-SDR-Inteligente-TCC",
    },
    {
      nome: "Froggy Geek Store",
      descricao:
        "E-commerce em PHP puro com arquitetura MVC: dashboard administrativo com KPIs, roleta de cupons, carteira digital, checkout e gestão de estoque.",
      tags: ["PHP", "MySQL", "MVC", "Bootstrap", "Chart.js"],
      demo: "",
      codigo: "https://github.com/ThayBellona/froggy-geek-store",
    },
    {
      nome: "Windows Web 95",
      descricao:
        "Trabalho da disciplina Construção de Páginas Web I: uma área de trabalho estilo Windows 95 feita com HTML, CSS e JavaScript puro, com janelas, lixeira, assistente e troca de wallpaper.",
      tags: ["HTML", "CSS", "JavaScript"],
      demo: "https://thaybellona.github.io/Windows-Web-95---HTML---JS/",
      codigo: "https://github.com/ThayBellona/Windows-Web-95---HTML---JS",
    },
  ],

  artigos: [
    {
      aba: "📻 Rádio FM + IA",
      titulo: "Extração e Análise de Dados de Rádio FM: Utilizando SDR com Inteligência Artificial",
      onde: "Anais Estendidos do XXXII WebMedia (SBC) · também apresentado no XI ConCT (IFAC)",
      ano: "2026",
      autores: "Thay Guimarães Bellona, Davi Brito do Nascimento, Flávio Miranda de Farias, Debora C. Muchaluat-Saade",
      resumo:
        "Ferramenta de código aberto que usa receptores RTL-SDR para captar rádio FM, transcrever as falas com o Whisper e extrair padrões do discurso com PLN, transformando ondas de rádio em dados estruturados e auditáveis.",
      link: "https://doi.org/10.5753/webmedia_estendido.2026.34493",
    },
    {
      aba: "💜 Mulheres na TI",
      titulo: "Barreiras Invisíveis à Permanência de Mulheres na Tecnologia: Relato de Experiências na Amazônia Ocidental",
      onde: "20º Women in Information Technology (WIT) · 46º CSBC, Gramado/RS",
      ano: "2026",
      autores: "Esther Hadassa Lima de Carvalho, Thay Guimarães Bellona",
      resumo:
        "Um relato duplo sobre os obstáculos silenciosos que afastam mulheres da TI. Não basta abrir a porta: é preciso reorganizar espaços e tecnologias para que todo mundo caiba e se sinta acolhido.",
      link: "https://doi.org/10.5753/wit.2026.22091",
    },
  ],

  contatos: [
    { rotulo: "LinkedIn", url: "https://www.linkedin.com/in/thay-bellona-%F0%9F%8F%B3%EF%B8%8F%E2%80%8D%E2%9A%A7%EF%B8%8F-068715386/" },
    { rotulo: "GitHub", url: "https://github.com/ThayBellona" },
    { rotulo: "E-mail", url: "mailto:thaybellona@gmail.com" },
  ],
};
