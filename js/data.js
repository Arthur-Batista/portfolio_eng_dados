/**
 * Portfolio Data Configuration
 * Update this file to modify portfolio content
 */

const portfolioData = {
    // Personal Information
    personal: {
        name: "Arthur Batista",
        title: "Engenheiro de Dados | Ingestão e Analytics",
        location: "Salvador, Bahia, Brasil",
        bio: "Estudante de Ciência da Computação na UFBA, especializado em construir pipelines de ingestão e processamento de dados escaláveis. Transformo fontes de dados não estruturadas em data products confiáveis que geram impacto mensurável no negócio.",
        email: "arthurbat12.as@gmail.com",
        linkedin: "https://linkedin.com/in/arthur-batista12",
        github: "https://github.com/arthur-batista"
    },

    // Stats Cards
    stats: [
        { number: "99%", label: "Ganho Produtividade" },
        { number: "4+", label: "Projetos Entregues" },
        { number: "2027", label: "Graduação UFBA" }
    ],

    // Impact Metrics
    impact: [
        { metric: "4 Pipelines", description: "Ingestão e processamento em produção" },
        { metric: "DuckDB + Pandas", description: "Processamento analítico de alto volume" },
        { metric: "Idempotência", description: "Pipelines resilientes e reproduzíveis" },
        { metric: "Data Quality", description: "Validação e governança em cada etapa" }
    ],

    // Experience
    experience: [
        {
            role: "Engenheiro de Dados e Analytics",
            company: "Neoenergia • Monitoramento da Receita",
            period: "Fev 2025 – Atual",
            highlights: [
                "Construí <strong>4 pipelines de ingestão e processamento</strong> em produção que processam dados de 5 distribuidoras (Coelba, Cosern, Elektro, Pernambuco, Brasília), impactando operações em escala nacional",
                "Desenvolvi pipeline de ingestão de fontes governamentais não estruturadas com Python e Playwright, implementando <strong>validação de qualidade</strong> e processamento paralelo que reduz latência em 99% (de 3-5 min/registro para 30 registros/min)",
                "Implementei solução ETL que processa <strong>milhões de registros</strong> do Cadastro Único com DuckDB, reduzindo tempo de execução de 12 horas para 45 minutos através de consultas analíticas otimizadas em memória",
                "Criei pipeline orquestrado de extração de data products do SAP BW com execução programada 2x/dia, garantindo <strong>idempotência</strong> através de verificação de estado e disponibilizando tabelas analíticas prontas no início do expediente",
                "Desenvolvi sistema de integração SAP com cruzamento de bases financeiras, implementando <strong>validação automática de integridade</strong> e reduzindo processo de horas para 5 minutos"
            ]
        },
        {
            role: "Desenvolvedor Full-stack (Trainee)",
            company: "InfoJr UFBA",
            period: "Abr 2024 – Jul 2024",
            highlights: [
                "Atuei no desenvolvimento de aplicações full-stack em ambiente ágil, focando na integração eficiente entre Back-end e Banco de Dados",
                "Colaborei na modelagem de dados e implementação de funcionalidades, garantindo boas práticas de versionamento com Git e trabalho em equipe"
            ]
        }
    ],

    // Skills
    skills: {
        "Linguagens & Core": ["Python", "SQL"],
        "Data Engineering": ["ETL Pipelines", "Data Ingestion", "DuckDB", "Pandas", "Schema Validation", "Data Quality", "Idempotency"],
        "Orquestração & DevOps": ["Apache Airflow", "Docker", "Docker Compose", "Git", "Linux"],
        "Big Data & Distributed": ["PySpark", "Partitioning", "Parallel Processing", "AWS S3"],
        "Analytics Engineering": ["Data Modeling", "Data Products", "Power BI", "Analytical Tables"],
        "Integrações & Sources": ["SAP GUI Scripting", "SAP HANA", "API REST", "Playwright", "Web Data Extraction"],
        "Práticas & Metodologias": ["Data Governance", "Logging & Monitoring", "Error Handling", "Desenvolvimento Ágil"],
        "Idiomas": ["Português (Nativo)", "Inglês (Avançado)"]
    }
};

// Export for use in other modules (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}
