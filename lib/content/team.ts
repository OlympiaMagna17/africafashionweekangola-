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
];
