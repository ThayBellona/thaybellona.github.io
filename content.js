/* ============================================================
   CONTEÚDO DO PORTFÓLIO
   Edite só este arquivo para trocar textos, projetos e artigos.
   ============================================================ */

const PORTFOLIO = {
  nome: "Thay Bellona",
  pronomes: "ela/delu",
  titulo: "Analista de Dados · Power BI · Desenvolvedora Web · Designer Gráfica",
  local: "Rio Branco, Acre",
  sistema: "ThayOS 98",

  sobre: [
    "Olá! Eu sou a Thay. 👋",
    "Sou desenvolvedora formada em Sistemas pelo IFAC e trabalho com dados no Tribunal de Justiça do Acre (TJAC), na área de estatística e produtividade. Minha especialidade é Power BI: transformo números do Judiciário em painéis, indicadores e previsões que ajudam a guiar decisões.",
    "Antes dos dados, vim do design gráfico, com CorelDraw, Photoshop e Illustrator, e do desenvolvimento front-end e web design, com destaque para a U-Tech, empresa júnior da U-Verse. Também me especializei em IoT, Arduino e Business Intelligence pelo IFAC.",
    "Na pesquisa, publiquei sobre análise de rádio FM com SDR e inteligência artificial (WebMedia 2026 · SBC) e sobre as barreiras que afastam mulheres da tecnologia (WIT 2026 · CSBC).",
    "Gosto de juntar criatividade e tecnologia para resolver problemas reais. Estou aberta a novos desafios: presencial, híbrido ou remoto.",
  ],

  habilidades: [
    "Power BI (especialidade)",
    "R",
    "Python",
    "SQL",
    "PHP · microsserviços",
    "Looker Studio (Data Studio)",
    "Qlik",
    "HTML, CSS e JavaScript",
    "CorelDraw, Photoshop e Illustrator",
    "IoT e Arduino",
  ],

  experiencia: [
    {
      cargo: "Assessora Técnica em Análise de Dados",
      onde: "Tribunal de Justiça do Acre (TJAC)",
      periodo: "Atual",
      descricao:
        "Estatística e produtividade: acompanhamento de indicadores, metas e dados do Prêmio CNJ de Qualidade. Participei do ano em que o TJAC conquistou, pela primeira vez, o Selo Diamante.",
    },
    {
      cargo: "Estagiária em Dados",
      onde: "Tribunal de Justiça do Acre (TJAC)",
      periodo: "",
      descricao:
        "Monitoramento de metas e predição de resultados com Power BI. As projeções ajudaram a guiar as estratégias do Tribunal até o Selo Ouro no Prêmio CNJ de Qualidade.",
    },
    {
      cargo: "Desenvolvedora Front-end e Web Designer",
      onde: "U-Tech · empresa júnior da U-Verse",
      periodo: "",
      descricao: "Desenvolvimento front-end e web design.",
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
      demo: "https://chromewebstore.google.com/detail/kopngbmbombajldpncdagbbmfnmffdog",
      codigo: "https://github.com/ThayBellona/tabby",
    },
    {
      nome: "Sistema SDR Inteligente",
      descricao:
        "Meu TCC: ferramenta de código aberto que capta rádio FM com receptores RTL-SDR de baixo custo, transcreve as falas com o Whisper e extrai padrões do discurso com PLN, tudo processado localmente. Transforma ondas de rádio em dados estruturados e auditáveis, com aplicação em OSINT e controle social.",
      tags: ["Python", "Whisper", "PLN", "RTL-SDR", "Power BI"],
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
      titulo: "Extração e Análise de Dados de Rádio FM: Utilizando SDR com Inteligência Artificial",
      onde: "Anais Estendidos do XXXII WebMedia (SBC) · também apresentado no XI ConCT (IFAC)",
      ano: "2026",
      autores: "Thay Guimarães Bellona, Davi Brito do Nascimento, Flávio Miranda de Farias, Debora C. Muchaluat-Saade",
      resumo:
        "Ferramenta de código aberto que usa receptores RTL-SDR para captar rádio FM, transcrever as falas com o Whisper e extrair padrões do discurso com PLN, transformando ondas de rádio em dados estruturados e auditáveis.",
      link: "https://doi.org/10.5753/webmedia_estendido.2026.34493",
    },
    {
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
