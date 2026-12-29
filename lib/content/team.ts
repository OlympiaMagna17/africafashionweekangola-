import type { Designer } from "@/lib/content/designers";

// Belleza y música: la misma ficha que los estilistas, con el oficio en lugar
// del país. Textos enviados por cada participante, con la ortografía corregida;
// el de Evalina, escrito en primera persona, pasa a tercera.
export const team: Designer[] = [
  {
    id: "wilfi-lemos",
    name: "Wilfi Lemos",
    discipline: { pt: "Maquilhagem", en: "Make-up", fr: "Maquillage" },
    role: {
      pt: "Maquilhadora e fundadora da Wilfi Dreams",
      en: "Make-up artist and founder of Wilfi Dreams",
      fr: "Maquilleuse et fondatrice de Wilfi Dreams",
    },
    photo: "/designers/wilfi-lemos.webp",
    bio: {
      pt: [
        "Wilfi Lemos é maquilhadora e fundadora da Wilfi Dreams, marca que atua na área da beleza e da estética, com especialidade em desfiles de moda, publicidade, gravação de videoclipes e sessões fotográficas.",
      ],
      en: [
        "Wilfi Lemos is a make-up artist and the founder of Wilfi Dreams, a beauty and aesthetics brand specialising in fashion shows, advertising, music videos and photo shoots.",
      ],
      fr: [
        "Wilfi Lemos est maquilleuse et fondatrice de Wilfi Dreams, une marque de beauté et d'esthétique spécialisée dans les défilés de mode, la publicité, les clips vidéo et les séances photo.",
      ],
    },
  },
  {
    id: "evalina",
    name: "Evalina",
    discipline: { pt: "Penteados", en: "Hair", fr: "Coiffure" },
    role: {
      pt: "Fundadora e diretora criativa da Rosto Rosa",
      en: "Founder and creative director of Rosto Rosa",
      fr: "Fondatrice et directrice de création de Rosto Rosa",
    },
    photo: "/designers/evalina.webp",
    bio: {
      pt: [
        "Evalina é a fundadora da Rosto Rosa e Serviços, Lda., empresa angolana de serviços profissionais de beleza. Especialista em penteados africanos, trabalha também a maquilhagem e o styling para noivas, eventos e passarela, em Luanda, com atendimento personalizado para noivas, modelos, artistas e clientes particulares.",
        "A sua missão é valorizar a beleza da mulher africana, unindo técnica, elegância e cuidado com o cabelo natural. Partilha esse saber em masterclasses de penteados africanos.",
      ],
      en: [
        "Evalina is the founder of Rosto Rosa e Serviços, Lda., an Angolan company offering professional beauty services. A specialist in African hairstyles, she also works in make-up and styling for brides, events and the runway, in Luanda, with a personal service for brides, models, artists and private clients.",
        "Her mission is to celebrate the beauty of African women, uniting technique, elegance and care for natural hair. She shares that knowledge in masterclasses on African hairstyles.",
      ],
      fr: [
        "Evalina est la fondatrice de Rosto Rosa e Serviços, Lda., une entreprise angolaise de services professionnels de beauté. Spécialiste des coiffures africaines, elle travaille aussi le maquillage et le stylisme pour les mariées, les événements et les défilés, à Luanda, avec un accompagnement personnalisé pour les mariées, les mannequins, les artistes et les particuliers.",
        "Sa mission est de mettre en valeur la beauté de la femme africaine, en unissant technique, élégance et soin du cheveu naturel. Elle transmet ce savoir dans des masterclasses de coiffures africaines.",
      ],
    },
    collection: {
      label: { pt: "Conceito", en: "Concept", fr: "Concept" },
      title: {
        pt: "Coroas Africanas – A Elegância da Noiva Clássica",
        en: "African Crowns – The Elegance of the Classic Bride",
        fr: "Couronnes africaines – L'élégance de la mariée classique",
      },
      visible: 2,
      text: {
        pt: [
          "Quatro linhas de penteados: tranças clássicas coroadas, de acabamento limpo e desenhado; coques africanos elegantes, altos e baixos, com trança embutida; penteados com perucas e volume, para impacto de passarela; e penteados com acessórios, pérolas, dourado e detalhes africanos.",
          "Cada penteado adapta-se ao rosto, ao vestido e ao conceito de cada modelo, com harmonia, conforto e um acabamento impecável para fotografia e vídeo.",
        ],
        en: [
          "Four lines of hairstyles: classic crown braids with a clean, sculpted finish; elegant African buns, high and low, with inset braids; styles with wigs and volume, for runway impact; and styles with accessories, pearls, gold and African details.",
          "Each hairstyle adapts to the face, the dress and the concept of each model, with harmony, comfort and an impeccable finish for photography and video.",
        ],
        fr: [
          "Quatre lignes de coiffures : des tresses classiques en couronne, à la finition nette et dessinée ; des chignons africains élégants, hauts et bas, avec tresse intégrée ; des coiffures avec perruques et volume, pour marquer le défilé ; et des coiffures avec accessoires, perles, doré et détails africains.",
          "Chaque coiffure s'adapte au visage, à la robe et au concept de chaque mannequin, avec harmonie, confort et une finition impeccable pour la photo et la vidéo.",
        ],
      },
    },
  },
  {
    id: "djni",
    name: "DJNI",
    discipline: { pt: "Música", en: "Music", fr: "Musique" },
    role: {
      pt: "DJ e produtora angolana",
      en: "Angolan DJ and producer",
      fr: "DJ et productrice angolaise",
    },
    photo: "/designers/djni.webp",
    logo: {
      src: "/designers/logo-djni.webp",
      width: 560,
      height: 457,
      alt: "DJNI",
      background: "#FFFFFF",
    },
    quote: {
      pt: "«A música é a linguagem universal do coração»",
      en: "“Music is the universal language of the heart”",
      fr: "« La musique est le langage universel du cœur »",
    },
    bioVisible: 3,
    bio: {
      pt: [
        "DJNI é uma DJ e produtora angolana cuja identidade sonora une a alma de África à energia da música eletrónica global. Com uma assinatura musical que atravessa o Afro House, Melodic House, Tech House, Deep House e EDM, cria experiências imersivas onde ritmos, melodias e emoções se fundem numa linguagem universal.",
        "Engenheira sénior de formação e profissão, e artista por paixão, DJNI transporta para a música a precisão, a disciplina e a visão estratégica que definem o seu percurso profissional. Com uma forte ligação ao desporto, à dança, às raízes africanas e à cultura latina, incluindo a sua experiência como professora de salsa, inspirada pela tradição cubana, desenvolveu uma sensibilidade artística singular, marcada por grooves envolventes, transições fluidas e uma presença em palco magnética.",
        "A sua vivência internacional, entre África, Europa, Médio Oriente, Américas e Ásia, moldou uma visão musical cosmopolita, na qual a herança africana dialoga com influências latinas e sonoridades eletrónicas contemporâneas.",
        "Apesar do percurso relativamente recente como DJ, DJNI tem vindo a afirmar-se como um dos nomes emergentes da cena House angolana, levando a sua energia a palcos nacionais e internacionais, com atuações no Dubai, na Índia, em Portugal, na África do Sul e em Angola. De encontros culturais intimistas a grandes multidões, incluindo audiências de cerca de 18 000 pessoas, distingue-se pela versatilidade, autenticidade e capacidade de transformar cada set numa experiência coletiva de energia e emoção.",
        "A sua identidade musical é alimentada por um universo de influências que atravessa gerações e geografias: das lendas angolanas Bonga, Carlos Burity e Waldemar Bastos às vozes eternas de Cabo Verde, como Cesária Évora e Tito Paris; da força da música latina de Celia Cruz e Pablo Milanés às referências globais da música eletrónica, como Louie Vega, Anané Vega, Black Coffee, Bob Sinclar, Djeff, Luís Rafael, CamelPhat e RÜFÜS DU SOL. Nina Simone, Michael Jackson, Tina Turner, Prince e Madonna, a par de grandes nomes do jazz como Miles Davis e Ella Fitzgerald, completam um património musical que continua a inspirar a sua expressão artística.",
        "Mais do que uma DJ, DJNI é uma embaixadora de uma identidade musical sem fronteiras: uma artista que transforma as suas raízes numa linguagem contemporânea, aproxima culturas e cria momentos em que milhares de pessoas podem sentir a mesma energia, independentemente da sua origem.",
        "A sua missão é clara: levar a alma de África ao mundo, através de uma música que une culturas, liberta emoções e transforma cada pista de dança numa só família.",
      ],
      en: [
        "DJNI is an Angolan DJ and producer whose sound brings together the soul of Africa and the energy of global electronic music. With a musical signature that moves through Afro House, Melodic House, Tech House, Deep House and EDM, she creates immersive experiences where rhythms, melodies and emotions merge into a universal language.",
        "A senior engineer by training and profession, and an artist by passion, DJNI brings to music the precision, discipline and strategic vision that define her professional career. With strong ties to sport, dance, her African roots and Latin culture, including her experience as a salsa teacher inspired by the Cuban tradition, she has developed a singular artistic sensibility, marked by enveloping grooves, fluid transitions and a magnetic stage presence.",
        "Her international experience, between Africa, Europe, the Middle East, the Americas and Asia, has shaped a cosmopolitan musical vision in which African heritage converses with Latin influences and contemporary electronic sounds.",
        "Although her path as a DJ is relatively recent, DJNI has been establishing herself as one of the emerging names in the Angolan House scene, taking her energy to national and international stages with performances in Dubai, India, Portugal, South Africa and Angola. From intimate cultural gatherings to large crowds, including audiences of around 18,000 people, she stands out for her versatility, her authenticity and her ability to turn each set into a collective experience of energy and emotion.",
        "Her musical identity is nourished by a universe of influences that crosses generations and geographies: from the Angolan legends Bonga, Carlos Burity and Waldemar Bastos to the eternal voices of Cape Verde, such as Cesária Évora and Tito Paris; from the strength of the Latin music of Celia Cruz and Pablo Milanés to global references of electronic music such as Louie Vega, Anané Vega, Black Coffee, Bob Sinclar, Djeff, Luís Rafael, CamelPhat and RÜFÜS DU SOL. Nina Simone, Michael Jackson, Tina Turner, Prince and Madonna, alongside great names of jazz such as Miles Davis and Ella Fitzgerald, complete a musical heritage that continues to inspire her artistic expression.",
        "More than a DJ, DJNI is an ambassador of a musical identity without borders: an artist who turns her roots into a contemporary language, brings cultures closer and creates moments in which thousands of people can feel the same energy, wherever they come from.",
        "Her mission is clear: to take the soul of Africa to the world, through music that unites cultures, frees emotions and turns every dance floor into one family.",
      ],
      fr: [
        "DJNI est une DJ et productrice angolaise dont l'identité sonore unit l'âme de l'Afrique à l'énergie de la musique électronique mondiale. Avec une signature musicale qui traverse l'Afro House, la Melodic House, la Tech House, la Deep House et l'EDM, elle crée des expériences immersives où rythmes, mélodies et émotions se fondent en un langage universel.",
        "Ingénieure senior de formation et de métier, et artiste par passion, DJNI apporte à la musique la précision, la discipline et la vision stratégique qui définissent son parcours professionnel. Très liée au sport, à la danse, à ses racines africaines et à la culture latine, avec notamment son expérience de professeure de salsa inspirée par la tradition cubaine, elle a développé une sensibilité artistique singulière, marquée par des grooves enveloppants, des transitions fluides et une présence scénique magnétique.",
        "Son expérience internationale, entre l'Afrique, l'Europe, le Moyen-Orient, les Amériques et l'Asie, a façonné une vision musicale cosmopolite, dans laquelle l'héritage africain dialogue avec les influences latines et les sonorités électroniques contemporaines.",
        "Malgré un parcours de DJ relativement récent, DJNI s'affirme comme l'un des noms émergents de la scène House angolaise, portant son énergie sur des scènes nationales et internationales, avec des prestations à Dubaï, en Inde, au Portugal, en Afrique du Sud et en Angola. Des rencontres culturelles intimistes aux grandes foules, dont des publics d'environ 18 000 personnes, elle se distingue par sa polyvalence, son authenticité et sa capacité à transformer chaque set en une expérience collective d'énergie et d'émotion.",
        "Son identité musicale se nourrit d'un univers d'influences qui traverse les générations et les géographies : des légendes angolaises Bonga, Carlos Burity et Waldemar Bastos aux voix éternelles du Cap-Vert, comme Cesária Évora et Tito Paris ; de la force de la musique latine de Celia Cruz et Pablo Milanés aux références mondiales de la musique électronique, comme Louie Vega, Anané Vega, Black Coffee, Bob Sinclar, Djeff, Luís Rafael, CamelPhat et RÜFÜS DU SOL. Nina Simone, Michael Jackson, Tina Turner, Prince et Madonna, aux côtés de grands noms du jazz comme Miles Davis et Ella Fitzgerald, complètent un patrimoine musical qui continue d'inspirer son expression artistique.",
        "Plus qu'une DJ, DJNI est l'ambassadrice d'une identité musicale sans frontières : une artiste qui transforme ses racines en un langage contemporain, rapproche les cultures et crée des moments où des milliers de personnes peuvent ressentir la même énergie, quelle que soit leur origine.",
        "Sa mission est claire : porter l'âme de l'Afrique dans le monde, à travers une musique qui unit les cultures, libère les émotions et transforme chaque piste de danse en une seule famille.",
      ],
    },
  },
  {
    id: "paulo-alves",
    name: "Paulo Alves",
    discipline: { pt: "Música", en: "Music", fr: "Musique" },
    role: {
      pt: "DJ, realizador e apresentador do programa de rádio MixFM",
      en: "DJ, producer and host of the radio show MixFM",
      fr: "DJ, réalisateur et présentateur de l'émission de radio MixFM",
    },
    photo: "/designers/paulo-alves.webp",
    quote: {
      pt: "«House Music Keep On Rocking»",
      en: "“House Music Keep On Rocking”",
      fr: "« House Music Keep On Rocking »",
    },
    bioVisible: 3,
    bio: {
      pt: [
        "Paulo Alves entrou no mundo da música e da rádio em 1995, com apenas 16 anos. Realizou os programas Alta Tensão, Supermix e Explosão Jovem, todos ligados à música eletrónica, e há mais de 16 anos realiza e apresenta o MixFM, um dos programas de maior audiência da rádio em Angola, hoje conhecido em todo o país e no estrangeiro.",
        "Apelidado de mestre do House em Angola, é, com o irmão Ricardo Alves, o maior divulgador do estilo no país. Atuou em todas as províncias angolanas e também em Portugal, na Alemanha, nos Países Baixos, nos Estados Unidos, na África do Sul, na Namíbia, em Cabo Verde e no Brasil, com passagens por casas emblemáticas como o Paradiso, em Amesterdão, e o Watergate, em Berlim.",
        "Partilhou o palco com nomes mundiais como Louie Vega, Roger Sanchez, David Morales, Black Coffee, Bob Sinclar, Dennis Ferrer, Taboo (Black Eyed Peas), Sam Holt (Copyright), Hardsoul, Gregor Salto, Hyenah, MoBlack, Coyu, Shovell e Boddhi Satva, entre muitos outros.",
        "Em 2013 organizou o Sangano Summer Beats e o Electro Bay, considerados dos maiores eventos de música eletrónica realizados até então em Angola; o segundo reuniu mais de 35 000 pessoas. Fez ainda a abertura do espetáculo Zona 5 e Amigos, perante cerca de 80 000. Em julho de 2014 tocou durante 12 horas seguidas para cerca de 11 000 pessoas, na Praça da Independência, em Luanda.",
        "Na Alemanha, participou duas vezes no festival Fusion, atuou no Carnaval das Culturas, em Berlim, e, em 2022 e 2023, na Rave the Planet, herdeira da Love Parade e uma das maiores street parades do mundo.",
        "Editou três coletâneas de misturas, «MixFM – 2 Anos», «15 Anos de Carreira» e «Fanta DJ Tour», e coproduziu o êxito «Africa Unite», com Nsoki e DJ Maphorisa, distinguido com vários prémios em África. Foi nomeado duas vezes para melhor DJ de África e, durante seis anos, foi o DJ oficial da Ballantine's Angola.",
        "Em 2024 abriu, na baixa de Luanda, o Cultrain, uma sala de eventos que recebe DJs nacionais e internacionais.",
      ],
      en: [
        "Paulo Alves entered the world of music and radio in 1995, aged just 16. He produced the shows Alta Tensão, Supermix and Explosão Jovem, all devoted to electronic music, and for more than 16 years he has produced and hosted MixFM, one of the most listened-to radio shows in Angola, now known throughout the country and abroad.",
        "Nicknamed the master of House in Angola, he is, together with his brother Ricardo Alves, the genre's leading champion in the country. He has played in every Angolan province, as well as in Portugal, Germany, the Netherlands, the United States, South Africa, Namibia, Cape Verde and Brazil, including landmark venues such as Paradiso in Amsterdam and Watergate in Berlin.",
        "He has shared the stage with world-famous names such as Louie Vega, Roger Sanchez, David Morales, Black Coffee, Bob Sinclar, Dennis Ferrer, Taboo (Black Eyed Peas), Sam Holt (Copyright), Hardsoul, Gregor Salto, Hyenah, MoBlack, Coyu, Shovell and Boddhi Satva, among many others.",
        "In 2013 he organised Sangano Summer Beats and Electro Bay, considered among the biggest electronic music events held in Angola up to that time; the second drew more than 35,000 people. He also opened the show Zona 5 e Amigos, before a crowd of around 80,000. In July 2014 he played for 12 hours non-stop to around 11,000 people at Praça da Independência, in Luanda.",
        "In Germany, he has taken part twice in the Fusion festival, performed at the Carnival of Cultures in Berlin and, in 2022 and 2023, at Rave the Planet, heir to the Love Parade and one of the biggest street parades in the world.",
        "He has released three mix compilations, “MixFM – 2 Anos”, “15 Anos de Carreira” and “Fanta DJ Tour”, and co-produced the hit “Africa Unite”, with Nsoki and DJ Maphorisa, which won several awards in Africa. He has been nominated twice for best DJ in Africa and was the official DJ of Ballantine's Angola for six years.",
        "In 2024 he opened Cultrain in downtown Luanda, an events venue that welcomes Angolan and international DJs.",
      ],
      fr: [
        "Paulo Alves est entré dans le monde de la musique et de la radio en 1995, à seulement 16 ans. Il a réalisé les émissions Alta Tensão, Supermix et Explosão Jovem, toutes consacrées à la musique électronique, et réalise et présente depuis plus de 16 ans MixFM, l'une des émissions les plus écoutées de la radio en Angola, aujourd'hui connue dans tout le pays et à l'étranger.",
        "Surnommé le maître de la House en Angola, il est, avec son frère Ricardo Alves, le plus grand ambassadeur du genre dans le pays. Il s'est produit dans toutes les provinces angolaises, ainsi qu'au Portugal, en Allemagne, aux Pays-Bas, aux États-Unis, en Afrique du Sud, en Namibie, au Cap-Vert et au Brésil, avec des passages dans des lieux emblématiques comme le Paradiso, à Amsterdam, et le Watergate, à Berlin.",
        "Il a partagé la scène avec des noms mondialement connus comme Louie Vega, Roger Sanchez, David Morales, Black Coffee, Bob Sinclar, Dennis Ferrer, Taboo (Black Eyed Peas), Sam Holt (Copyright), Hardsoul, Gregor Salto, Hyenah, MoBlack, Coyu, Shovell et Boddhi Satva, parmi beaucoup d'autres.",
        "En 2013, il a organisé Sangano Summer Beats et Electro Bay, considérés parmi les plus grands événements de musique électronique organisés jusque-là en Angola ; le second a réuni plus de 35 000 personnes. Il a aussi assuré l'ouverture du spectacle Zona 5 e Amigos, devant environ 80 000 personnes. En juillet 2014, il a joué 12 heures d'affilée devant environ 11 000 personnes, sur la Praça da Independência, à Luanda.",
        "En Allemagne, il a participé deux fois au festival Fusion, s'est produit au Carnaval des cultures de Berlin et, en 2022 et 2023, à Rave the Planet, héritière de la Love Parade et l'une des plus grandes street parades du monde.",
        "Il a publié trois compilations de mix, « MixFM – 2 Anos », « 15 Anos de Carreira » et « Fanta DJ Tour », et coproduit le tube « Africa Unite », avec Nsoki et DJ Maphorisa, récompensé par plusieurs prix en Afrique. Il a été nommé deux fois au titre de meilleur DJ d'Afrique et a été, pendant six ans, le DJ officiel de Ballantine's Angola.",
        "En 2024, il a ouvert dans le centre de Luanda le Cultrain, une salle d'événements qui accueille des DJ angolais et internationaux.",
      ],
    },
    honours: {
      pt: [
        "2025 · Condecorado pelo Governo Provincial de Luanda pelo contributo à cultura angolana, nos 50 anos da independência",
        "2023 · Melhor DJ de House Music, Angola DJ Awards",
        "2022 · Prémio Carreira, Angola Music Awards",
        "2017 · Melhor DJ, Moda Luanda",
        "2016 · Melhor DJ, Angola Music Awards",
        "2015 · Melhor DJ, Moda Luanda e Angola Music Awards",
        "2014 · Melhor DJ, Angola Music Awards",
        "2011 · Melhor DJ, Moda Luanda",
      ],
      en: [
        "2025 · Honoured by the Provincial Government of Luanda for his contribution to Angolan culture, on the 50th anniversary of independence",
        "2023 · Best House Music DJ, Angola DJ Awards",
        "2022 · Career Award, Angola Music Awards",
        "2017 · Best DJ, Moda Luanda",
        "2016 · Best DJ, Angola Music Awards",
        "2015 · Best DJ, Moda Luanda and Angola Music Awards",
        "2014 · Best DJ, Angola Music Awards",
        "2011 · Best DJ, Moda Luanda",
      ],
      fr: [
        "2025 · Décoré par le Gouvernement provincial de Luanda pour sa contribution à la culture angolaise, pour les 50 ans de l'indépendance",
        "2023 · Meilleur DJ de House Music, Angola DJ Awards",
        "2022 · Prix pour l'ensemble de sa carrière, Angola Music Awards",
        "2017 · Meilleur DJ, Moda Luanda",
        "2016 · Meilleur DJ, Angola Music Awards",
        "2015 · Meilleur DJ, Moda Luanda et Angola Music Awards",
        "2014 · Meilleur DJ, Angola Music Awards",
        "2011 · Meilleur DJ, Moda Luanda",
      ],
    },
  },
];
