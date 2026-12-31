import type { Locale } from "@/i18n";

type Localized<T> = Record<Locale, T>;

export interface Designer {
  /** Ancla de la ficha en la página: /designers#id */
  id: string;
  name: string;
  country?: Localized<string>;
  /** En belleza y música se rotula el oficio en lugar del país. */
  discipline?: Localized<string>;
  role: Localized<string>;
  /** Foto vertical 4:5. Mientras no llegue, la ficha lleva el nombre en su lugar y no sale en portada. */
  photo?: string;
  /** El fondo de la placa es el del propio logo, para que no se vea el corte. */
  logo?: { src: string; width: number; height: number; alt: string; background: string };
  quote?: Localized<string>;
  bio?: Localized<string[]>;
  /** Párrafos de la biografía a la vista (sin indicar, todos). */
  bioVisible?: number;
  collection?: {
    /** Rótulo propio, si no es una colección («Conceito»). */
    label?: Localized<string>;
    title: Localized<string>;
    text: Localized<string[]>;
    /** Párrafos a la vista; el resto queda detrás de «Ler mais». */
    visible: number;
  };
  honours?: Localized<string[]>;
}

// PARA AÑADIR UN PARTICIPANTE
// 1. Guardar en public/designers/ la foto vertical 4:5 (webp, unos 1120 px de
//    ancho) y el logo, si lo hay, recortado sin márgenes.
// 2. Copiar esta ficha al final de la lista y rellenarla en los tres idiomas. Lo
//    que no haya llegado (logo, quote, bio, collection, honours) se borra: la
//    página se adapta. La portada, el índice y la descripción se actualizan solos.
// 3. Su puesto se elige en lib/content/participants.ts; si no, sale al final.
//
//   {
//     id: "nombre-apellido",
//     name: "",
//     country: { pt: "", en: "", fr: "" },
//     role: { pt: "", en: "", fr: "" },
//     photo: "/designers/nombre-apellido.webp",
//     logo: { src: "/designers/logo-marca.webp", width: 560, height: 0, alt: "", background: "#FFFFFF" },
//     quote: { pt: "«»", en: "“”", fr: "«  »" },
//     bio: { pt: [""], en: [""], fr: [""] },
//     collection: {
//       title: { pt: "", en: "", fr: "" },
//       visible: 1,
//       text: { pt: [""], en: [""], fr: [""] },
//     },
//     honours: { pt: ["2026 · "], en: ["2026 · "], fr: ["2026 · "] },
//   },
//
// Los textos en portugués son los que envía cada participante, con la ortografía
// corregida. El de Nana Tamakloe resume su perfil, que llegó en inglés.
export const designers: Designer[] = [
  {
    id: "alda-duarte",
    name: "Alda Duarte",
    country: { pt: "Angola", en: "Angola", fr: "Angola" },
    role: {
      pt: "Estilista e fundadora da Alda Fun in Fashion",
      en: "Designer and founder of Alda Fun in Fashion",
      fr: "Styliste et fondatrice d'Alda Fun in Fashion",
    },
    photo: "/designers/alda-duarte.webp",
    logo: {
      src: "/designers/logo-alda.webp",
      width: 560,
      height: 248,
      alt: "Alda Fun in Fashion",
      background: "#FFFFFF",
    },
    quote: {
      pt: "«Da sobra ao luxo»",
      en: "“From scrap to luxury”",
      fr: "« De la chute au luxe »",
    },
    bio: {
      pt: [
        "Alda Maria Rosado Duarte é estilista, modelista e formadora profissional, com mais de 30 anos de experiência no universo da moda e da criação têxtil. Portuguesa a residir em Angola, fundou em 2013 a marca Alda Fun in Fashion, um projeto de moda autoral que une criatividade, identidade africana e sustentabilidade.",
        "O seu trabalho distingue-se pela transformação de resíduos sólidos têxteis em tecidos, peças de vestuário e acessórios exclusivos, dando uma nova vida aos materiais através do conceito «Da sobra ao luxo».",
        "Com uma abordagem contemporânea e consciente, Alda valoriza a cultura africana, a produção artesanal e a inovação, afirmando a moda como uma ferramenta de expressão, transformação e desenvolvimento sustentável.",
        "A sua missão é contribuir para uma indústria da moda mais responsável, inclusiva e representativa de África.",
      ],
      en: [
        "Alda Maria Rosado Duarte is a fashion designer, pattern maker and professional trainer with more than 30 years of experience in fashion and textile creation. Portuguese and based in Angola, she founded Alda Fun in Fashion in 2013, an original fashion project that brings together creativity, African identity and sustainability.",
        "Her work stands out for turning solid textile waste into exclusive fabrics, garments and accessories, giving materials a new life through the concept “From scrap to luxury”.",
        "With a contemporary and conscious approach, Alda values African culture, craftsmanship and innovation, affirming fashion as a tool for expression, transformation and sustainable development.",
        "Her mission is to contribute to a fashion industry that is more responsible, more inclusive and more representative of Africa.",
      ],
      fr: [
        "Alda Maria Rosado Duarte est styliste, modéliste et formatrice professionnelle, avec plus de 30 ans d'expérience dans l'univers de la mode et de la création textile. Portugaise résidant en Angola, elle a fondé en 2013 la marque Alda Fun in Fashion, un projet de mode d'auteur qui réunit créativité, identité africaine et durabilité.",
        "Son travail se distingue par la transformation de déchets textiles solides en tissus, vêtements et accessoires exclusifs, donnant une nouvelle vie aux matières à travers le concept « De la chute au luxe ».",
        "Avec une approche contemporaine et consciente, Alda valorise la culture africaine, la production artisanale et l'innovation, affirmant la mode comme un outil d'expression, de transformation et de développement durable.",
        "Sa mission est de contribuer à une industrie de la mode plus responsable, plus inclusive et plus représentative de l'Afrique.",
      ],
    },
    collection: {
      title: {
        pt: "O Pensador de Alkebulan – O Despertar",
        en: "The Thinker of Alkebulan – The Awakening",
        fr: "Le Penseur d'Alkebulan – L'Éveil",
      },
      visible: 1,
      text: {
        pt: [
          "Uma coleção que convida à reflexão sobre identidade, ancestralidade e evolução africana. Inspirada na força das raízes e na consciência de quem somos, explora a transformação de resíduos sólidos têxteis em tecidos e peças de moda autorais.",
          "Através de uma fusão entre sustentabilidade, criatividade e identidade africana, a coleção dá uma nova vida aos materiais, transformando desperdício em valor, memória em expressão e tradição em futuro.",
          "O Despertar é um convite a parar, refletir e transformar. Uma visão de moda consciente, com identidade africana e olhar no futuro.",
        ],
        en: [
          "A collection that invites reflection on African identity, ancestry and evolution. Inspired by the strength of roots and the awareness of who we are, it explores the transformation of solid textile waste into original fabrics and fashion pieces.",
          "Through a fusion of sustainability, creativity and African identity, the collection gives materials a new life, turning waste into value, memory into expression and tradition into future.",
          "The Awakening is an invitation to pause, reflect and transform. A vision of conscious fashion, with an African identity and its eyes on the future.",
        ],
        fr: [
          "Une collection qui invite à la réflexion sur l'identité, l'ancestralité et l'évolution africaines. Inspirée par la force des racines et la conscience de qui nous sommes, elle explore la transformation de déchets textiles solides en tissus et en pièces de mode d'auteur.",
          "À travers une fusion entre durabilité, créativité et identité africaine, la collection donne une nouvelle vie aux matières, transformant le gaspillage en valeur, la mémoire en expression et la tradition en avenir.",
          "L'Éveil est une invitation à s'arrêter, à réfléchir et à transformer. Une vision de la mode consciente, à l'identité africaine et au regard tourné vers l'avenir.",
        ],
      },
    },
  },
  {
    id: "nana-tamakloe",
    name: "Nana Tamakloe",
    country: { pt: "Gana", en: "Ghana", fr: "Ghana" },
    role: {
      pt: "À frente da Fohrella, marca de moda masculina",
      en: "Leading Fohrella, a menswear brand",
      fr: "À la tête de Fohrella, marque de mode masculine",
    },
    photo: "/designers/nana-tamakloe.webp",
    logo: {
      src: "/designers/logo-fohrella.webp",
      width: 560,
      height: 183,
      alt: "Fohrella",
      background: "#FDFDFD",
    },
    bio: {
      pt: [
        "Nana Tamakloe é uma voz pioneira da moda africana, com um percurso que une jornalismo de moda e produção de eventos. Fundador do FashionGHANA.com e força criativa por trás da Accra Fashion Week, tem ajudado a moldar a moda africana contemporânea e a levá-la a todo o mundo.",
        "Jornalista de moda desde 2012, deu a inúmeros designers africanos cobertura, visibilidade e credibilidade nos mercados internacionais. É também o criador e anfitrião do African Fashion Summit, que reúne profissionais do setor para debater os desafios e as inovações da moda em África.",
        "Foi orador e moderador no BRICS Fashion Summit, em Moscovo, e levou a sua voz ao Memphis in May, nos Estados Unidos. Em 2024 foi convidado do programa TechStitched, na Etiópia.",
      ],
      en: [
        "Nana Tamakloe is a pioneering voice in African fashion, with a career that brings together fashion journalism and event production. Founder of FashionGHANA.com and the creative force behind Accra Fashion Week, he has helped shape contemporary African fashion and take it to the world.",
        "A fashion journalist since 2012, he has given countless African designers coverage, visibility and credibility in international markets. He is also the creator and host of the African Fashion Summit, which gathers industry professionals to address the challenges and innovations of fashion in Africa.",
        "He was a speaker and moderator at the BRICS Fashion Summit in Moscow, and took his voice to Memphis in May in the United States. In 2024 he was invited to the TechStitched programme in Ethiopia.",
      ],
      fr: [
        "Nana Tamakloe est une voix pionnière de la mode africaine, avec un parcours qui réunit journalisme de mode et production d'événements. Fondateur de FashionGHANA.com et force créative derrière l'Accra Fashion Week, il contribue à façonner la mode africaine contemporaine et à la porter dans le monde entier.",
        "Journaliste de mode depuis 2012, il a offert à d'innombrables designers africains couverture, visibilité et crédibilité sur les marchés internationaux. Il est aussi le créateur et l'hôte de l'African Fashion Summit, qui réunit les professionnels du secteur autour des défis et des innovations de la mode en Afrique.",
        "Il a été intervenant et modérateur au BRICS Fashion Summit, à Moscou, et a porté sa voix au Memphis in May, aux États-Unis. En 2024, il a été invité au programme TechStitched, en Éthiopie.",
      ],
    },
    honours: {
      pt: [
        "2025 · Uma das 25 pessoas mais poderosas da indústria da moda do Gana, segundo a Nueva Comms",
        "2021 · Prémio de carreira, Ghana Model Awards",
        "2020 · Accra Fashion Week, melhor evento do ano",
        "2019 · Menção de honra, Victoria Michaels Foundation",
      ],
      en: [
        "2025 · One of the 25 most powerful individuals in Ghana's fashion industry, according to Nueva Comms",
        "2021 · Lifetime Achievement Award, Ghana Model Awards",
        "2020 · Accra Fashion Week, Best Event of the Year",
        "2019 · Citation of Honor, Victoria Michaels Foundation",
      ],
      fr: [
        "2025 · L'une des 25 personnes les plus puissantes de l'industrie de la mode au Ghana, selon Nueva Comms",
        "2021 · Prix pour l'ensemble de sa carrière, Ghana Model Awards",
        "2020 · Accra Fashion Week, meilleur événement de l'année",
        "2019 · Citation d'honneur, Victoria Michaels Foundation",
      ],
    },
  },
  {
    id: "analoyd",
    name: "AnaLoyd",
    country: { pt: "Angola", en: "Angola", fr: "Angola" },
    role: {
      pt: "Marca de moda, desde 2006",
      en: "Fashion brand, since 2006",
      fr: "Marque de mode, depuis 2006",
    },
    photo: "/designers/analoyd.webp",
    logo: {
      src: "/designers/logo-analoyd.webp",
      width: 560,
      height: 485,
      alt: "AnaLoyd",
      background: "#000000",
    },
    quote: {
      pt: "«O Afrofuturismo é presente, é luz e é majestade»",
      en: "“Afrofuturism is present, it is light and it is majesty”",
      fr: "« L'Afrofuturisme est présent, il est lumière et il est majesté »",
    },
    collection: {
      title: {
        pt: "Coroa de Marfim e Ouro",
        en: "Crown of Ivory and Gold",
        fr: "Couronne d'Ivoire et d'Or",
      },
      visible: 2,
      text: {
        pt: [
          "AnaLoyd apresenta uma colecção que nasce do encontro entre a memória ancestral e o futuro imaginado. Sob o tema do Afrofuturismo, cada peça funciona como uma ponte entre tempos: raízes profundas africanas, o rigor elegante da era vitoriana e uma visão tecnológica de amanhã. É uma colecção que não olha para trás com nostalgia, mas com poder.",
          "As tranças são o coração conceptual do desfile. Símbolo de identidade, mapa de histórias e arquitectura de beleza, inspiram bordados em relevo, tramas metálicas e texturas entrelaçadas que percorrem corpetes, mangas e barras. Em alguns looks, fios luminosos e cordões de fibra óptica imitam tranças que descem pelos ombros, como se o cabelo se tivesse transformado em tecnologia.",
          "Da era vitoriana, AnaLoyd herda a teatralidade das silhuetas, as golas altas, os folhos, as mangas volumosas e os detalhes de renda, reinterpretados com tecidos tecnológicos, metalizados e iridescentes. O passado é desconstruído e reconstruído, ganhando uma nova atitude: orgulhosa, soberana e livre de qualquer submissão histórica.",
          "Os espartilhos regressam como armadura e não como restrição. Estruturados em couro, cetim e materiais holográficos, com fivelas geométricas e detalhes dourados, definem a silhueta e conferem uma presença quase de guerreira cósmica. São usados sobre vestidos fluidos, camisas oversized ou capas esculturais, afirmando que a força também pode ser delicada.",
          "Os maxi dresses trazem movimento e dramatismo à passarela. Em cascatas de seda, tule e organza, flutuam como nebulosas em tons de ouro, azul-noite, violeta profundo, verde esmeralda e cobre. Caudas longas, capas plissadas e volumes arquitectónicos criam imagens de realeza intergaláctica, onde cada passo parece atravessar uma nova dimensão.",
          "Em «Coroa de Marfim e Ouro», AnaLoyd celebra a mulher e o homem africanos como criadores do futuro, guardiões da herança e protagonistas de uma nova elegância. Mais do que um desfile, é uma declaração: o Afrofuturismo é presente, é luz e é majestade.",
        ],
        en: [
          "AnaLoyd presents a collection born from the encounter between ancestral memory and an imagined future. Under the theme of Afrofuturism, each piece works as a bridge between times: deep African roots, the elegant rigour of the Victorian era and a technological vision of tomorrow. It is a collection that looks back not with nostalgia, but with power.",
          "Braids are the conceptual heart of the show. A symbol of identity, a map of stories and an architecture of beauty, they inspire raised embroidery, metallic weaves and interlaced textures that run along bodices, sleeves and hems. In some looks, luminous threads and fibre-optic cords imitate braids falling over the shoulders, as if hair had turned into technology.",
          "From the Victorian era, AnaLoyd inherits theatrical silhouettes, high collars, ruffles, voluminous sleeves and lace details, reinterpreted in technological, metallic and iridescent fabrics. The past is deconstructed and rebuilt, gaining a new attitude: proud, sovereign and free from any historical submission.",
          "Corsets return as armour, not as restriction. Structured in leather, satin and holographic materials, with geometric buckles and golden details, they define the silhouette and lend the presence almost of a cosmic warrior. They are worn over flowing dresses, oversized shirts or sculptural capes, affirming that strength can also be delicate.",
          "The maxi dresses bring movement and drama to the runway. In cascades of silk, tulle and organza, they float like nebulae in shades of gold, midnight blue, deep violet, emerald green and copper. Long trains, pleated capes and architectural volumes create images of intergalactic royalty, where every step seems to cross into a new dimension.",
          "In “Crown of Ivory and Gold”, AnaLoyd celebrates African women and men as creators of the future, guardians of heritage and protagonists of a new elegance. More than a fashion show, it is a statement: Afrofuturism is present, it is light and it is majesty.",
        ],
        fr: [
          "AnaLoyd présente une collection née de la rencontre entre la mémoire ancestrale et un futur imaginé. Sous le thème de l'Afrofuturisme, chaque pièce agit comme un pont entre les époques : des racines africaines profondes, la rigueur élégante de l'ère victorienne et une vision technologique de demain. C'est une collection qui ne regarde pas en arrière avec nostalgie, mais avec puissance.",
          "Les tresses sont le cœur conceptuel du défilé. Symbole d'identité, carte d'histoires et architecture de beauté, elles inspirent des broderies en relief, des trames métalliques et des textures entrelacées qui parcourent corsages, manches et ourlets. Dans certaines tenues, des fils lumineux et des cordons de fibre optique imitent des tresses qui descendent sur les épaules, comme si les cheveux s'étaient transformés en technologie.",
          "De l'ère victorienne, AnaLoyd hérite la théâtralité des silhouettes, les cols hauts, les volants, les manches volumineuses et les détails de dentelle, réinterprétés dans des tissus technologiques, métallisés et iridescents. Le passé est déconstruit et reconstruit, gagnant une nouvelle attitude : fière, souveraine et libre de toute soumission historique.",
          "Les corsets reviennent comme une armure et non comme une contrainte. Structurés en cuir, en satin et en matières holographiques, avec des boucles géométriques et des détails dorés, ils définissent la silhouette et confèrent une présence presque de guerrière cosmique. Ils se portent sur des robes fluides, des chemises oversize ou des capes sculpturales, affirmant que la force peut aussi être délicate.",
          "Les robes longues apportent mouvement et intensité dramatique au podium. En cascades de soie, de tulle et d'organza, elles flottent comme des nébuleuses dans des tons d'or, de bleu nuit, de violet profond, de vert émeraude et de cuivre. Longues traînes, capes plissées et volumes architecturaux créent des images de royauté intergalactique, où chaque pas semble traverser une nouvelle dimension.",
          "Dans « Couronne d'Ivoire et d'Or », AnaLoyd célèbre la femme et l'homme africains comme créateurs du futur, gardiens de l'héritage et protagonistes d'une nouvelle élégance. Plus qu'un défilé, c'est une déclaration : l'Afrofuturisme est présent, il est lumière et il est majesté.",
        ],
      },
    },
  },
  {
    id: "jofre-cardoso",
    name: "Jofre Cardoso",
    country: { pt: "Angola", en: "Angola", fr: "Angola" },
    role: {
      pt: "Estilista de moda alternativa",
      en: "Alternative fashion designer",
      fr: "Styliste de mode alternative",
    },
    photo: "/designers/jofre-cardoso.webp",
    bio: {
      pt: [
        "Jofre Cardoso começou a trabalhar na moda em 2016, explorando essencialmente a moda alternativa, na sua dimensão mais experimental e conceptual. As suas principais referências são a moda alternativa japonesa, a era vitoriana e a moda de subculturas.",
        "Participou em desfiles em Cabo Verde, no Huíla Fashion Week, no Angola Fashion Show e no Angola 51, entre outros.",
      ],
      en: [
        "Jofre Cardoso began working in fashion in 2016, exploring above all alternative fashion in its most experimental and conceptual dimension. His main references are Japanese alternative fashion, the Victorian era and subculture fashion.",
        "He has taken part in shows in Cape Verde and in Huíla Fashion Week, Angola Fashion Show and Angola 51, among others.",
      ],
      fr: [
        "Jofre Cardoso a commencé à travailler dans la mode en 2016, en explorant surtout la mode alternative, dans sa dimension la plus expérimentale et conceptuelle. Ses principales références sont la mode alternative japonaise, l'ère victorienne et la mode des subcultures.",
        "Il a participé à des défilés au Cap-Vert, à la Huíla Fashion Week, à l'Angola Fashion Show et à Angola 51, entre autres.",
      ],
    },
    collection: {
      title: { pt: "Afro-alternativo", en: "Afro-alternative", fr: "Afro-alternatif" },
      visible: 1,
      text: {
        pt: [
          "Nesta coleção, o estilista explora ativamente a liberdade de expressão, sem colocar limites ao processo criativo.",
        ],
        en: [
          "In this collection, the designer actively explores freedom of expression, setting no limits on the creative process.",
        ],
        fr: [
          "Dans cette collection, le styliste explore activement la liberté d'expression, sans poser de limites au processus créatif.",
        ],
      },
    },
  },
  {
    // Trayectoria: muzangala.ao (17-7-2023) y ticket.ao («Angola 51», 21-11-2026).
    id: "rui-lopes",
    name: "Rui Lopes",
    country: { pt: "Angola", en: "Angola", fr: "Angola" },
    role: {
      pt: "Estilista da marca Afrikanus",
      en: "Designer of the Afrikanus label",
      fr: "Styliste de la marque Afrikanus",
    },
    photo: "/designers/rui-lopes.webp",
    logo: {
      src: "/designers/logo-afrikanus.webp",
      width: 560,
      height: 200,
      alt: "Afrikanus by Rui Lopes",
      background: "#FFFFFF",
    },
    bio: {
      pt: [
        "Rui Lopes assina a marca Afrikanus. Em 2023 celebrou 21 anos de carreira com um desfile no Palácio de Ferro, em Luanda, e em novembro de 2026 reuniu colegas e amigos no desfile «Angola 51», no Nacional Cine Teatro.",
      ],
      en: [
        "Rui Lopes is the name behind the Afrikanus label. In 2023 he celebrated his 21-year career with a show at the Palácio de Ferro in Luanda, and in November 2026 he brought colleagues and friends together for the “Angola 51” show at the Nacional Cine Teatro.",
      ],
      fr: [
        "Rui Lopes signe la marque Afrikanus. En 2023, il a célébré 21 ans de carrière avec un défilé au Palácio de Ferro, à Luanda, et en novembre 2026 il a réuni collègues et amis pour le défilé « Angola 51 », au Nacional Cine Teatro.",
      ],
    },
    collection: {
      title: { pt: "Tons de África", en: "Tones of Africa", fr: "Tons d'Afrique" },
      visible: 2,
      text: {
        pt: [
          "Entre o sensual, o clássico, o urbano e o glamoroso, esta coleção traz diferentes texturas numa combinação de tecidos africanos com chiffons, sedas e outras fibras naturais, com traços entre botões, fechos, pregas e folhos que realçam a diversidade da cultura africana.",
          "Uma coleção que também chama a atenção para o ecossistema, com algumas peças recicladas.",
        ],
        en: [
          "Between the sensual, the classic, the urban and the glamorous, this collection brings together different textures in a combination of African fabrics with chiffons, silks and other natural fibres, with details of buttons, zips, pleats and ruffles that highlight the diversity of African culture.",
          "A collection that also draws attention to the ecosystem, with some recycled pieces.",
        ],
        fr: [
          "Entre le sensuel, le classique, l'urbain et le glamour, cette collection apporte différentes textures dans une combinaison de tissus africains avec des mousselines, des soies et d'autres fibres naturelles, avec des détails de boutons, de fermetures, de plis et de volants qui soulignent la diversité de la culture africaine.",
          "Une collection qui attire aussi l'attention sur l'écosystème, avec quelques pièces recyclées.",
        ],
      },
    },
  },
  {
    id: "isa-silva",
    name: "Isa Silva",
    country: { pt: "Brasil", en: "Brazil", fr: "Brésil" },
    role: {
      pt: "Estilista, diretora criativa e empresária",
      en: "Designer, creative director and entrepreneur",
      fr: "Styliste, directrice de création et entrepreneuse",
    },
    photo: "/designers/isa-silva-2.webp",
    quote: {
      pt: "«Acredite no seu axé»",
      en: "“Believe in your axé”",
      fr: "« Croyez en votre axé »",
    },
    bioVisible: 3,
    bio: {
      pt: [
        "Isa Silva é estilista, diretora criativa, empresária, consultora estratégica, palestrante e influenciadora de negócios. Nascida em Barreiras, no interior da Bahia, é um dos nomes de destaque da moda autoral brasileira contemporânea. Sua formação reúne Design e Gestão de Moda pela UNIFACS, na Bahia, e Tecnologia em Produção do Vestuário pelo SENAI São Paulo.",
        "Fundadora da marca que leva seu nome, Isa Silva construiu uma trajetória pautada pela valorização das ancestralidades afro-brasileira e indígena, pela diversidade, inclusão e transformação social. Sob o lema «Acredite no seu axé», desenvolve uma linguagem criativa que conecta moda, identidade, memória, cultura e representatividade.",
        "Suas criações já passaram por importantes plataformas da moda brasileira, como a Casa de Criadores e o São Paulo Fashion Week, apresentando uma proposta de moda sem distinção de gênero, que celebra a pluralidade dos corpos e rompe com padrões tradicionais de vestimenta.",
        "Ao longo de sua trajetória, realizou colaborações de destaque com grandes marcas e empresas, entre elas Havaianas, Chandon, Disney, Vivo, Magalu, C&A e Tok&Stok, ampliando o diálogo entre moda, mercado, cultura e inovação.",
        "Sua atuação também ultrapassa as fronteiras brasileiras. Com carreira internacional, apresentou seu trabalho em cidades e circuitos criativos como Nova York, Paris e Portugal, além de participar de iniciativas no continente africano. Em Burkina Faso, esteve a convite da Embaixada do Brasil e da Feira Preta, fortalecendo intercâmbios culturais e criativos entre Brasil e África.",
        "Em 2025, ao completar dez anos de trajetória, a marca passou por um importante processo de reposicionamento e renovação de identidade, passando a se chamar oficialmente Isa Silva. A nova identidade visual e criativa foi desenvolvida em parceria com o estúdio Colletivo, simbolizando uma nova fase de maturidade, expansão e afirmação de sua trajetória pessoal e profissional.",
        "Para além da moda, Isa Silva atua como palestrante e consultora estratégica, compartilhando experiências sobre empreendedorismo, posicionamento de marca, economia criativa, diversidade, cultura e inovação. Sua atuação conecta criatividade e visão de negócios, contribuindo para ampliar a presença de novos olhares e narrativas no mercado.",
        "Como mulher trans e travesti, também é uma voz atuante na luta pelos direitos humanos e pela comunidade LGBTQIAPN+, utilizando sua trajetória e seu trabalho como instrumentos de transformação, visibilidade e representatividade.",
        "Sua criação reafirma a potência de uma moda brasileira contemporânea, anticolonial, plural e socialmente comprometida. Uma trajetória que transforma identidade em linguagem, criatividade em negócio e ancestralidade em futuro.",
      ],
      en: [
        "Isa Silva is a fashion designer, creative director, entrepreneur, strategic consultant, speaker and business influencer. Born in Barreiras, in the interior of Bahia, she is one of the leading names in contemporary Brazilian designer fashion. She trained in Fashion Design and Management at UNIFACS, in Bahia, and in Clothing Production Technology at SENAI São Paulo.",
        "Founder of the brand that bears her name, Isa Silva has built a career guided by the appreciation of Afro-Brazilian and Indigenous ancestry, and by diversity, inclusion and social transformation. Under the motto “Believe in your axé”, she develops a creative language that connects fashion, identity, memory, culture and representation.",
        "Her creations have been shown on major Brazilian fashion platforms such as Casa de Criadores and São Paulo Fashion Week, presenting fashion without gender distinction that celebrates the plurality of bodies and breaks with traditional dress codes.",
        "Throughout her career she has carried out notable collaborations with major brands and companies, among them Havaianas, Chandon, Disney, Vivo, Magalu, C&A and Tok&Stok, broadening the dialogue between fashion, market, culture and innovation.",
        "Her work also reaches beyond Brazil. With an international career, she has presented it in cities and creative circuits such as New York, Paris and Portugal, and has taken part in initiatives on the African continent. She visited Burkina Faso at the invitation of the Embassy of Brazil and Feira Preta, strengthening cultural and creative exchanges between Brazil and Africa.",
        "In 2025, on completing ten years, the brand went through a major process of repositioning and renewal, officially taking the name Isa Silva. The new visual and creative identity was developed in partnership with the studio Colletivo, symbolising a new phase of maturity, expansion and affirmation of her personal and professional path.",
        "Beyond fashion, Isa Silva works as a speaker and strategic consultant, sharing her experience of entrepreneurship, brand positioning, the creative economy, diversity, culture and innovation. Her work connects creativity and business vision, helping to bring new perspectives and narratives to the market.",
        "As a trans woman and travesti, she is also an active voice in the struggle for human rights and for the LGBTQIAPN+ community, using her path and her work as instruments of transformation, visibility and representation.",
        "Her work reaffirms the power of a contemporary Brazilian fashion that is anticolonial, plural and socially committed. A path that turns identity into language, creativity into business and ancestry into future.",
      ],
      fr: [
        "Isa Silva est styliste, directrice de création, entrepreneuse, consultante en stratégie, conférencière et influenceuse dans le monde des affaires. Née à Barreiras, à l'intérieur de l'État de Bahia, elle est l'un des grands noms de la mode d'auteur brésilienne contemporaine. Elle s'est formée au design et à la gestion de la mode à l'UNIFACS, à Bahia, et aux technologies de production du vêtement au SENAI São Paulo.",
        "Fondatrice de la marque qui porte son nom, Isa Silva a construit un parcours guidé par la valorisation des ancestralités afro-brésilienne et autochtone, par la diversité, l'inclusion et la transformation sociale. Sous la devise « Croyez en votre axé », elle développe un langage créatif qui relie mode, identité, mémoire, culture et représentativité.",
        "Ses créations ont été présentées sur d'importantes plateformes de la mode brésilienne, comme la Casa de Criadores et la São Paulo Fashion Week, avec une proposition de mode sans distinction de genre, qui célèbre la pluralité des corps et rompt avec les codes vestimentaires traditionnels.",
        "Au fil de son parcours, elle a réalisé des collaborations remarquées avec de grandes marques et entreprises, parmi lesquelles Havaianas, Chandon, Disney, Vivo, Magalu, C&A et Tok&Stok, élargissant le dialogue entre mode, marché, culture et innovation.",
        "Son travail dépasse aussi les frontières du Brésil. Avec une carrière internationale, elle l'a présenté dans des villes et des circuits créatifs comme New York, Paris et le Portugal, et a participé à des initiatives sur le continent africain. Elle s'est rendue au Burkina Faso à l'invitation de l'ambassade du Brésil et de Feira Preta, renforçant les échanges culturels et créatifs entre le Brésil et l'Afrique.",
        "En 2025, pour ses dix ans, la marque a connu un important processus de repositionnement et de renouvellement de son identité, prenant officiellement le nom d'Isa Silva. La nouvelle identité visuelle et créative a été développée en partenariat avec le studio Colletivo, symbole d'une nouvelle phase de maturité, d'expansion et d'affirmation de son parcours personnel et professionnel.",
        "Au-delà de la mode, Isa Silva est conférencière et consultante en stratégie, et partage son expérience de l'entrepreneuriat, du positionnement de marque, de l'économie créative, de la diversité, de la culture et de l'innovation. Son travail relie créativité et vision des affaires, contribuant à élargir la présence de nouveaux regards et de nouveaux récits sur le marché.",
        "Femme trans et travesti, elle est aussi une voix active dans la lutte pour les droits humains et pour la communauté LGBTQIAPN+, faisant de son parcours et de son travail des instruments de transformation, de visibilité et de représentativité.",
        "Sa création réaffirme la puissance d'une mode brésilienne contemporaine, anticoloniale, plurielle et socialement engagée. Un parcours qui transforme l'identité en langage, la créativité en entreprise et l'ancestralité en avenir.",
      ],
    },
  },
  {
    id: "xizoro",
    name: "Martinho José Cossa",
    country: { pt: "Moçambique", en: "Mozambique", fr: "Mozambique" },
    role: {
      pt: "Diretor executivo da Xizoro, alfaiataria contemporânea",
      en: "Executive director of Xizoro, contemporary tailoring",
      fr: "Directeur exécutif de Xizoro, maison de tailleur contemporaine",
    },
    photo: "/designers/xizoro.webp",
    logo: {
      src: "/designers/logo-xizoro.webp",
      width: 560,
      height: 179,
      alt: "Xizoro",
      background: "#000000",
    },
    quote: {
      pt: "«Raízes de ontem, roupa de amanhã»",
      en: "“Yesterday's roots, tomorrow's clothes”",
      fr: "« Racines d'hier, vêtements de demain »",
    },
    bioVisible: 2,
    bio: {
      pt: [
        "A Xizoro trabalha no mundo da moda desde 2014, tendo-se consolidado como marca a partir de 2016. Sediada em Maputo, é uma casa de alfaiataria contemporânea especializada na confeção de fatos sob medida, com produção própria e uma equipa maioritariamente moçambicana que acompanha cada peça do conceito ao acabamento final. Ao longo deste percurso, já atendeu mais de 2000 clientes individuais e mais de 10 grandes empresas de renome, trabalhando com tecidos de alta qualidade e gramagem, do algodão ao cashmere, e com técnicas de corte e costura apuradas que garantem precisão e ajuste perfeito em cada encomenda.",
        "A maior inspiração da Xizoro é África: a riqueza de habilidades, recursos e criatividade que o continente tem para oferecer. A marca nasce da convicção de que África deve ser vista não apenas como fonte de matéria-prima, mas como referência de excelência em tudo o que produz, e é essa visão que orienta cada peça, cada corte e cada decisão criativa.",
        "Atualmente, a Xizoro está em processo de construção e montagem de uma fábrica própria, com a visão de contribuir para o mercado moçambicano de moda através da produção em larga escala para marcas nacionais. O projeto visa garantir a estas marcas um controlo de qualidade rigoroso, do início ao fim do processo produtivo, até à entrega do trabalho que os seus próprios clientes desejam.",
        "Sob a direção executiva de Martinho José Cossa, a Xizoro continua a consolidar-se como referência em alfaiataria de autor em Moçambique, combinando técnica, uma identidade visual distintiva, em preto e dourado, e uma visão de futuro para a indústria da moda no país.",
      ],
      en: [
        "Xizoro has worked in fashion since 2014 and established itself as a brand from 2016. Based in Maputo, it is a contemporary tailoring house specialising in made-to-measure suits, with its own production and a mostly Mozambican team that follows each piece from concept to final finish. Along the way it has served more than 2,000 individual clients and more than 10 major companies, working with high-quality fabrics, from cotton to cashmere, and refined cutting and sewing techniques that guarantee precision and a perfect fit in every order.",
        "Xizoro's greatest inspiration is Africa: the wealth of skills, resources and creativity that the continent has to offer. The brand was born of the conviction that Africa should be seen not only as a source of raw materials, but as a benchmark of excellence in everything it produces, and it is this vision that guides every piece, every cut and every creative decision.",
        "Xizoro is currently building and fitting out its own factory, with the aim of contributing to the Mozambican fashion market through large-scale production for national brands. The project seeks to guarantee these brands rigorous quality control, from the beginning to the end of the production process, through to the delivery of the work their own clients want.",
        "Under the executive direction of Martinho José Cossa, Xizoro continues to establish itself as a reference for designer tailoring in Mozambique, combining technique, a distinctive visual identity in black and gold, and a vision of the future for the country's fashion industry.",
      ],
      fr: [
        "Xizoro travaille dans la mode depuis 2014 et s'est affirmée comme marque à partir de 2016. Installée à Maputo, c'est une maison de tailleur contemporaine spécialisée dans la confection de costumes sur mesure, avec sa propre production et une équipe en majorité mozambicaine qui accompagne chaque pièce du concept à la finition. Au fil de ce parcours, elle a servi plus de 2 000 clients particuliers et plus de 10 grandes entreprises de renom, travaillant des tissus de haute qualité, du coton au cachemire, avec des techniques de coupe et de couture soignées qui garantissent précision et ajustement parfait à chaque commande.",
        "La plus grande inspiration de Xizoro est l'Afrique : la richesse de savoir-faire, de ressources et de créativité que le continent a à offrir. La marque naît de la conviction que l'Afrique doit être vue non seulement comme une source de matières premières, mais comme une référence d'excellence dans tout ce qu'elle produit, et c'est cette vision qui oriente chaque pièce, chaque coupe et chaque décision créative.",
        "Xizoro construit et équipe actuellement sa propre usine, avec l'ambition de contribuer au marché mozambicain de la mode par une production à grande échelle pour des marques nationales. Le projet vise à garantir à ces marques un contrôle de qualité rigoureux, du début à la fin du processus de production, jusqu'à la livraison du travail que souhaitent leurs propres clients.",
        "Sous la direction exécutive de Martinho José Cossa, Xizoro continue de s'affirmer comme une référence du tailleur d'auteur au Mozambique, alliant technique, identité visuelle distinctive, en noir et or, et vision d'avenir pour l'industrie de la mode dans le pays.",
      ],
    },
    collection: {
      title: { pt: "Kunta Kinte", en: "Kunta Kinte", fr: "Kunta Kinte" },
      visible: 5,
      text: {
        pt: [
          "Tentaram mudar-lhe o nome. Chamaram-lhe Toby. Ele nunca esqueceu que era Kunta Kinte.",
          "Filho do povo mandinga, foi arrancado da sua terra. Mas levou África dentro de si: na voz, no andar, na memória.",
          "Agora imagina uma África que nunca foi acorrentada. Livre, forte e dona do seu futuro, onde os tambores e as estrelas falam a mesma língua.",
          "É aí que nasce esta coleção: entre a África que resistiu e a África que sonhamos. Criada em Moçambique, com os pés na terra e os olhos no amanhã.",
          "Cada peça é para quem sabe de onde vem e não tem medo de ir longe. Para quem entra numa sala e traz consigo todos os que vieram antes.",
        ],
        en: [
          "They tried to change his name. They called him Toby. He never forgot that he was Kunta Kinte.",
          "A son of the Mandinka people, he was torn from his land. But he carried Africa within him: in his voice, in his walk, in his memory.",
          "Now imagine an Africa that was never chained. Free, strong and master of its own future, where the drums and the stars speak the same language.",
          "That is where this collection is born: between the Africa that resisted and the Africa we dream of. Created in Mozambique, with its feet on the ground and its eyes on tomorrow.",
          "Each piece is for those who know where they come from and are not afraid to go far. For those who walk into a room and bring with them everyone who came before.",
        ],
        fr: [
          "On a voulu changer son nom. On l'a appelé Toby. Il n'a jamais oublié qu'il était Kunta Kinte.",
          "Fils du peuple mandingue, il a été arraché à sa terre. Mais il a emporté l'Afrique en lui : dans la voix, dans la démarche, dans la mémoire.",
          "Imagine maintenant une Afrique qui n'a jamais été enchaînée. Libre, forte et maîtresse de son avenir, où les tambours et les étoiles parlent la même langue.",
          "C'est là que naît cette collection : entre l'Afrique qui a résisté et l'Afrique dont nous rêvons. Créée au Mozambique, les pieds sur terre et les yeux tournés vers demain.",
          "Chaque pièce est pour ceux qui savent d'où ils viennent et n'ont pas peur d'aller loin. Pour ceux qui entrent dans une pièce et amènent avec eux tous ceux qui les ont précédés.",
        ],
      },
    },
  },
  {
    id: "tadeu-ariclenes",
    name: "Tadeu Ariclenes",
    country: { pt: "Angola", en: "Angola", fr: "Angola" },
    role: {
      pt: "Designer de moda e fundador da Tadeu Ariclenes Brand",
      en: "Fashion designer and founder of Tadeu Ariclenes Brand",
      fr: "Créateur de mode et fondateur de Tadeu Ariclenes Brand",
    },
    photo: "/designers/tadeu-ariclenes.webp",
    logo: {
      src: "/designers/logo-tadeu-ariclenes.webp",
      width: 560,
      height: 475,
      alt: "Tadeu Ariclenes",
      background: "#FFFFFF",
    },
    quote: {
      pt: "«The Man Behind Women»",
      en: "“The Man Behind Women”",
      fr: "« The Man Behind Women »",
    },
    bio: {
      pt: [
        "Tadeu Ariclenes Chambassuco Somavie, nascido em 1998 no município do Lobito, província de Benguela, é um designer de moda, diretor criativo, empreendedor e influenciador digital angolano, reconhecido pela sua abordagem contemporânea ao luxo africano e pela capacidade de transformar a moda em expressão artística e cultural.",
        "Fundador da Tadeu Ariclenes Brand, criada em 2016, destaca-se pela conceção de peças sofisticadas, silhuetas marcantes e narrativas visuais que unem elegância, identidade africana e modernidade. Para Tadeu, a marca representa um tributo às mulheres, inspirado pelo apoio, proteção e dedicação que sempre recebeu ao longo da sua vida, visão refletida no slogan da marca.",
        "Apesar da sua formação em Recursos Humanos, Tadeu construiu o seu percurso de forma autodidata, movido pela paixão pela moda e pela criação. Com uma carreira de cerca de 10 anos, formações em Portugal e na África do Sul, diversas coleções lançadas e presença em várias passarelas, iniciou a sua trajetória no quintal da casa da sua avó, utilizando uma máquina de costura doméstica.",
        "Hoje, é considerado um dos nomes emergentes da nova geração da moda angolana, levando uma visão autêntica, sofisticada e contemporânea da moda africana para o cenário internacional.",
      ],
      en: [
        "Tadeu Ariclenes Chambassuco Somavie, born in 1998 in the municipality of Lobito, Benguela province, is an Angolan fashion designer, creative director, entrepreneur and digital influencer, recognised for his contemporary approach to African luxury and for his ability to turn fashion into artistic and cultural expression.",
        "Founder of Tadeu Ariclenes Brand, created in 2016, he stands out for sophisticated pieces, striking silhouettes and visual narratives that unite elegance, African identity and modernity. For Tadeu, the brand is a tribute to women, inspired by the support, protection and dedication he has received throughout his life, a vision reflected in the brand's slogan.",
        "Although he trained in Human Resources, Tadeu is a self-taught designer, driven by a passion for fashion and creation. With a career of around 10 years, courses in Portugal and South Africa, several collections launched and a presence on various runways, he began his journey in the backyard of his grandmother's house, using a domestic sewing machine.",
        "Today he is considered one of the emerging names of the new generation of Angolan fashion, taking an authentic, sophisticated and contemporary vision of African fashion to the international stage.",
      ],
      fr: [
        "Tadeu Ariclenes Chambassuco Somavie, né en 1998 dans la municipalité de Lobito, province de Benguela, est un créateur de mode, directeur artistique, entrepreneur et influenceur numérique angolais, reconnu pour son approche contemporaine du luxe africain et pour sa capacité à transformer la mode en expression artistique et culturelle.",
        "Fondateur de Tadeu Ariclenes Brand, créée en 2016, il se distingue par des pièces sophistiquées, des silhouettes marquantes et des récits visuels qui unissent élégance, identité africaine et modernité. Pour Tadeu, la marque est un hommage aux femmes, inspiré par le soutien, la protection et le dévouement qu'il a toujours reçus au long de sa vie, une vision reflétée dans le slogan de la marque.",
        "Malgré une formation en ressources humaines, Tadeu a construit son parcours en autodidacte, porté par sa passion pour la mode et la création. Avec une carrière d'une dizaine d'années, des formations au Portugal et en Afrique du Sud, plusieurs collections lancées et une présence sur de nombreux podiums, il a commencé son parcours dans la cour de la maison de sa grand-mère, avec une machine à coudre domestique.",
        "Aujourd'hui, il est considéré comme l'un des noms émergents de la nouvelle génération de la mode angolaise, portant une vision authentique, sophistiquée et contemporaine de la mode africaine sur la scène internationale.",
      ],
    },
  },
];
