const PORTFOLIO_DATA = {
    perfil: {
        logo: "ELIEL HENRIQUE",
        nome: "Eliel Henrique Dias de Oliveira",
        bio: "Graduando em Engenharia Elétrica na UFMG, técnico em Eletroeletrônica pela EETIPF e montador de instrumentos de precisão pelo SENAI.\n\nApaixonado por eletrônica, automação, lógica digital discreta, circuitos elétricos e prototipagem.\n\nBelo Horizonte, MG.",
        botoesHero: [
            { texto: "Ver Projetos", link: "projetos.html", primario: true },
            { texto: "Entrar em Contato", link: "#contato", primario: false }
        ],
        rodape: "© 2026 Eliel Henrique Dias de Oliveira. Todos os direitos reservados."
    },
    youtube: {
        titulo: "Canal no YouTube",
        descricao: "Bastidores de bancada, demonstrações de circuitos, protótipos em eletrônica digital/embarcada e experimentos práticos.",
        canalNome: "Eliel Henrique",
        canalUrl: "https://www.youtube.com/@Hexapod-xrl8",
        textoBotaoCanal: "Acessar Canal no YouTube ↗",
        videos: [
            {
                titulo: "Interruptor Acionado por Palmas — Demonstração",
                descricao: "Teste de reconhecimento acústico com Arduino Uno, sensor de som e acionamento de carga via relé.",
                videoId: "",
                url: "https://www.youtube.com/@eliel358"
            },
            {
                titulo: "Relógio Digital CMOS 60 Hz — Bancada e Testes",
                descricao: "Funcionamento da lógica discreta, divisor de frequência e exibição nos displays de 7 segmentos.",
                videoId: "",
                url: "https://www.youtube.com/@eliel358"
            }
        ]
    },
    projetos: [
        {
            id: "relogio-cmos-60hz",
            destaque: true,
            data: "2026",
            categoria: "Eletrônica Digital",
            titulo: "Relógio Digital CMOS (Sincronizado à Rede 60 Hz)",
            descricao: "Relógio digital de 24 horas (horas e minutos) sem microcontroladores, sincronizado à rede elétrica de 60 Hz e montado com lógica CMOS discreta, decodificadores BCD para 7 segmentos e ajustes rápido e lento.",
            tags: ["Eletrônica Digital", "CMOS", "60 Hz", "BCD / 7 Segmentos", "FETEC-2026"],
            linkTexto: "Detalhes do Projeto →",
            detalhesCompletos: "Projeto desenvolvido para a XXXV FETEC (Feira de Tecnologia e Ciência), que aconteceu na Escola Estadual Professor Fontes durante meu curso técnico em Eletroeletrônica. A ideia principal desse projeto era ser desenvolvido sem o uso de microcontroladores, utilizando a frequência de 60 Hz da rede elétrica (110/220 V) como alimentação dos CIs e como base para o clock do relógio.\n\nInicialmente, o circuito rebaixa a tensão com um transformador (6+6 V, 500 mA) e realiza retificação em onda completa e em meia onda. A parte em onda completa é tratada e regulada para +5 Vcc (usando um regulador de tensão 7805). O sinal de meia onda passa por um disparador Schmitt para gerar uma onda retangular limpa de 60 Hz. Essa frequência é dividida por 3600 por meio de um CD4040 e portas AND para produzir pulsos a uma frequência de 1 pulso por minuto.\n\nEsses pulsos alimentam contadores CD4029 ligados em cascata, que contam, em BCD, os minutos e as horas. A saída BCD é decodificada por decodificadores CD4511 e exibida em quatro displays de 7 segmentos de cátodo comum.\n\nEste projeto é interessante porque usamos um clock de 60 Hz para criar um clock de 1 pulso por minuto (que é o clock do primeiro contador), usamos esse clock para criar outro de 1 pulso a cada 10 minutos (que é o clock do segundo contador), usamos esse clock para criar outro de 1 pulso a cada 1 hora (que é o clock do terceiro contador) e, finalmente, usamos esse clock para criar um clock de 1 pulso a cada 10 horas (que é o clock do quarto contador e o que dá sinal para que o relógio vire de 23:59 para 00:00).",
            Aprendizados: [
                "Funcionamento do CD4040 e divisores de frequência em geral",
                "Funcionamento do CD4511 e decodificadores em geral",
                "Funcionamento do CD4029 e contadores em geral",
                "Funcionamento do CD4081",
                "Funcionamento de displays de 7 segmentos",
                "Resolver problemas relacionados a efeito antena",
                "Criar fonte regulada em +5 V"
            ],
            fotos: [
                {
                    url: "https://placehold.co/800x450/141414/f0f0f0?text=Foto+1:+Circuito+e+Displays",
                    legenda: "Montagem do relógio digital de 24h e displays de 7 segmentos"
                },
                {
                    url: "https://placehold.co/800x450/141414/f0f0f0?text=Foto+2:+Fonte,+Schmitt+e+Divisor",
                    legenda: "Etapa de fonte +5 V, condicionamento 60 Hz e divisão por 3600"
                },
                {
                    url: "https://placehold.co/800x450/141414/f0f0f0?text=Foto+3:+Ajuste+e+Bancada",
                    legenda: "Testes de ajuste rápido/lento e apresentação na FETEC"
                }
            ],
            linkExternoTexto: "Ver PDF do projeto",
            linkExternoUrl: "https://github.com/eliel358"
        },
        {
            id: "interruptor-palmas-arduino",
            destaque: true,
            data: "2026",
            categoria: "Sistemas Embarcados",
            titulo: "Interruptor Acionado por Palmas",
            descricao: "Projeto controlado com Arduino Uno, sensor de som e módulo relé de 5V para acionamento de iluminação de rede elétrica por reconhecimento acústico.",
            tags: ["Arduino", "C/C++", "Sensores", "Relé 5V"],
            linkTexto: "Ver Demonstração →",
            detalhesCompletos: "Sistema embarcado desenvolvido para automação residencial simples, permitindo ligar e desligar cargas AC (lâmpadas) através de um padrão de palmas.\n\nO firmware implementado em C++ no Arduino Uno filtra ruídos ambientes esporádicos exigindo uma sequência específica de pulsos sonoros dentro de uma janela de tempo definida para alternar o estado do relé.",
            Aprendizados: [
                "Microcontrolador ATmega328P (Arduino Uno)",
                "Sensor de som com microfone de eletreto e comparador LM393",
                "Isolamento galvânico via módulo relé 5V (10A / 250VAC)",
                "Algoritmo de debounce acústico e janela temporal em C++"
            ],
            fotos: [
                {
                    url: "https://placehold.co/800x450/141414/f0f0f0?text=Foto+1:+Prototipo+Arduino+e+Rele",
                    legenda: "Integração entre Arduino Uno, sensor acústico e módulo relé"
                },
                {
                    url: "https://placehold.co/800x450/141414/f0f0f0?text=Foto+2:+Teste+de+Acionamento",
                    legenda: "Teste prático de acionamento de carga em bancada"
                }
            ],
            linkExternoTexto: "Ver Código no GitHub",
            linkExternoUrl: "https://github.com/eliel358"
        }
    ],
    experiencias: [
        {
            cargo: "Estagiário Técnico",
            instituicao: "MI Electric Brasil — Belo Horizonte, MG",
            periodo: "outubro de 2025 — Presente",
            descricao: "Atuação técnica em Belo Horizonte com suporte a rotinas de engenharia elétrica, automação, testes e conformidade NR-12."
        },
        {
            cargo: "Aprendiz de Eletricista de Manutenção Eletroeletrônica",
            instituicao: "ALIATTO — Belo Horizonte, MG",
            periodo: "agosto de 2024 — agosto de 2025",
            descricao: "Atuação em manutenção eletroeletrônica, realização de testes, uso de ferramentas manuais e apoio operacional em Belo Horizonte."
        }
    ],
    formacoes: [
        {
            curso: "Bacharelado em Engenharia Elétrica (Electrical, Electronics and Communications Engineering)",
            instituicao: "Universidade Federal de Minas Gerais (UFMG)",
            periodo: "agosto de 2026 — agosto de 2031",
            descricao: "Graduação em Engenharia Elétrica na UFMG."
        },
        {
            curso: "Ensino Técnico em Eletroeletrônica",
            instituicao: "Escola Estadual Técnico Industrial Professor Fontes",
            periodo: "julho de 2025 — dezembro de 2026",
            descricao: "Formação técnica em Eletroeletrônica."
        },
        {
            curso: "Aprendizagem em Manutenção Eletroeletrônica (Manutenção Elétrica)",
            instituicao: "SENAI HORTO BH",
            periodo: "agosto de 2024 — agosto de 2025",
            descricao: "Formação de aprendiz em manutenção eletroeletrônica e manutenção elétrica."
        },
        {
            curso: "Qualificação Profissional Básica — Montador de Instrumentos de Precisão",
            instituicao: "SENAI HORTO BH",
            periodo: "outubro de 2023 — dezembro de 2023",
            descricao: "Qualificação profissional em montagem de instrumentos de precisão."
        },
        {
            curso: "Ensino Médio",
            instituicao: "Escola Estadual Assis Chateaubriand",
            periodo: "fevereiro de 2023 — dezembro de 2024",
            descricao: "Conclusão do ensino médio."
        }
    ],
    habilidades: [
        {
            categoria: "Principais Competências",
            itens: "Ferramentas manuais, Automação, Realização de testes"
        },
        {
            categoria: "Linguagens & Ferramentas",
            itens: "Python 3, C, C++, HTML/CSS, LaTeX, Microsoft Excel"
        },
        {
            categoria: "Eletrônica & Engenharia",
            itens: "Montagem de instrumentos de precisão, Manutenção eletroeletrônica, Arduino, Circuitos CMOS"
        }
    ],
    contatos: [
        { label: "Localização", valor: "Belo Horizonte - MG", url: "#contato" },
        { label: "E-mail", valor: "elielhenriquedias07@gmail.com", url: "mailto:elielhenriquedias07@gmail.com" },
        { label: "LinkedIn", valor: "linkedin.com/in/eliel-henrique-039833282", url: "https://www.linkedin.com/in/eliel-henrique-039833282" },
        { label: "GitHub", valor: "github.com/eliel358", url: "https://github.com/eliel358" },
        { label: "YouTube", valor: "youtube.com/@eliel358", url: "https://www.youtube.com/@eliel358" }
    ]
};