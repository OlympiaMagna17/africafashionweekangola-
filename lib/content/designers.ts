import type { Locale } from "@/i18n";

type Localized<T> = Record<Locale, T>;

export interface Designer {
  /** Ancla de la ficha en la página: /designers#id */
  id: string;
  name: string;
  country: Localized<string>;
  role: Localized<string>;
  /** Foto vertical 4:5 */
  photo: string;
  /** El fondo de la placa es el del propio logo, para que no se vea el corte. */
  logo?: { src: string; width: number; height: number; alt: string; background: string };
  quote?: Localized<string>;
  bio?: Localized<string[]>;
  collection?: {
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
        "Rui Lopes is the name behind the Afrikanus label. In 2023 he celebrated 21 years of career with a show at the Palácio de Ferro in Luanda, and in November 2026 he brought colleagues and friends together for the “Angola 51” show at the Nacional Cine Teatro.",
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
          "Between the sensual, the classic, the urban and the glamorous, this collection brings different textures in a combination of African fabrics with chiffons, silks and other natural fibres, with details of buttons, zips, pleats and ruffles that highlight the diversity of African culture.",
          "A collection that also draws attention to the ecosystem, with some recycled pieces.",
        ],
        fr: [
          "Entre le sensuel, le classique, l'urbain et le glamour, cette collection apporte différentes textures dans une combinaison de tissus africains avec des mousselines, des soies et d'autres fibres naturelles, avec des détails de boutons, de fermetures, de plis et de volants qui soulignent la diversité de la culture africaine.",
          "Une collection qui attire aussi l'attention sur l'écosystème, avec quelques pièces recyclées.",
        ],
      },
    },
  },
];
