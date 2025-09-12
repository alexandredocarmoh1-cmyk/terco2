
export type Module = {
  title: string;
  description: string;
  imageSrc: string;
  imageHint: string;
  metadata?: {
    lessons: number;
    duration: string;
    hasPdf: boolean;
  };
  link: string;
  videos: (string | { 
    url: string; 
    title?: string;
    description?: string;
    duration_min?: number;
    materials?: { title: string; url: string }[] 
  })[];
};

export type Bonus = Module & {
  isBonus?: boolean;
};

export const modules: Module[] = [
  {
    title: 'Meus Fornecedores',
    description: 'Lista atualizada de materiais, contas e links essenciais.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1Hti2xMcnsLiejVtPcwtMYV8I8DdKC6Q5',
    imageHint: 'materials list',
    metadata: { lessons: 0, duration: '0 min', hasPdf: true },
    link: '/modules/meus-fornecedores',
    videos: []
  },
  {
    title: 'Apostilas Digitais',
    description: 'Central de apostilas para download em PDF.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1M_RBasuWrsh6g1p7b_IQ2jMILFdNNezx',
    imageHint: 'digital books',
    metadata: { lessons: 0, duration: '0 min', hasPdf: true },
    link: '/modules/apostilas-digitais',
    videos: ['dummy'] // Add a dummy video to force page generation
  },
  {
    title: 'Materiais',
    description: 'Escolhendo os materiais (fios, contas, alicates).',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1RO-AUgJckPzrd3EddcahJri9rX-Wtaur',
    imageHint: 'craft supplies',
    metadata: { lessons: 1, duration: '45 min', hasPdf: true },
    link: '/modules/materiais',
    videos: [
      {
        url: 'https://www.youtube.com/embed/VtvKkbRXoEY?si=A6Kx2dv71dwnSzPi',
        title: 'Aula Completa de Materiais',
        description: 'Tudo o que você precisa saber para escolher os melhores materiais para seus terços e rosários.',
        duration_min: 45
      }
    ]
  },
  {
    title: 'Infantil',
    description: 'Modelos leves para crianças.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1t1fueQK3k58_JngcPx6JzNeo1OpivaPg',
    imageHint: 'children crafts',
    metadata: { lessons: 3, duration: '30 min', hasPdf: false },
    link: '/modules/infantil',
    videos: [
        {
          url: 'https://www.youtube.com/embed/pbb28Qt6di0?si=vT58UWTeLauC2r9o',
          title: 'Terço Infantil com Anjo',
          description: 'Aprenda a montar um terço delicado e seguro para crianças, com um lindo entremeio de anjo.',
          duration_min: 10
        },
        {
          url: 'https://www.youtube.com/embed/pSTqZC0O4bU?si=RCTMOFUb5lxrZ_sU',
          title: 'Modelo de Borboleta',
          description: 'Crie um terço infantil encantador com detalhes de borboleta, ideal para presentear.',
          duration_min: 12
        },
        {
          url: 'https://www.youtube.com/embed/xikynN0te3k?si=1N2Kxv7Dniew8O2K',
          title: 'Pulseira Infantil',
          description: 'Passo a passo para fazer uma pulseira de terço ajustável para os pequenos.',
          duration_min: 8
        }
    ]
  },
  {
    title: 'Com Nome',
    description: 'Personalização com nomes (alfabeto, montagem).',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1H1TjyD62Dxv1jdXHHWYthXAgmp1yQgD-',
    imageHint: 'personalized names',
    metadata: { lessons: 4, duration: '40 min', hasPdf: true },
    link: '/modules/com-nome',
    videos: [
        {
          url: 'https://www.youtube.com/embed/GL5CkSKpYh8?si=jyeqG2foAWXrj5hn',
          title: 'Técnica de Montagem com Nome',
          description: 'Aprenda a inserir nomes de forma harmoniosa no terço, escolhendo as letras certas.',
          duration_min: 12
        },
        {
          url: 'https://www.youtube.com/embed/88TjXc2NJdQ?si=c8zXgM6qBOnzQhQN',
          title: 'Terço com Nome e Entremeio',
          description: 'Como combinar nomes personalizados com entremeios devocionais.',
          duration_min: 10
        },
        {
          url: 'https://www.youtube.com/embed/88TjXc2NJdQ?si=r659DOuXfSnhq_Uy',
          title: 'Finalização e Acabamento',
          description: 'Dicas para um acabamento profissional em terços com nome, garantindo durabilidade.',
          duration_min: 8
        },
        {
          url: 'https://www.youtube.com/embed/G0akDlJCoT8?si=LMqAJ8EVs1oiz8r5',
          title: 'Inspirações de Modelos',
          description: 'Explore diferentes ideias e combinações para criar terços com nome únicos.',
          duration_min: 10
        }
    ]
  },
  {
    title: 'Entremeio',
    description: 'Variedades e composições com entremeios.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=10_YQwMjUydQ3vuZpJW94cPInO2ND7yr9',
    imageHint: 'bead spacers',
    metadata: { lessons: 3, duration: '20 min', hasPdf: false },
    link: '/modules/entremeio',
    videos: [
        {
          url: 'https://www.youtube.com/embed/0Vr9FoN2L2U?si=jvXkbMKQ5ZdaZrSv',
          title: 'Tipos de Entremeio',
          description: 'Conheça os principais tipos de entremeios e como escolher o ideal para cada terço.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/eDUCm1xL93A?si=CKAuvPDgOrQ6UlbU',
          title: 'Composição com Entremeios Grandes',
          description: 'Técnicas para harmonizar entremeios de destaque no design do seu terço.',
          duration_min: 8
        },
        {
          url: 'https://www.youtube.com/embed/gK3SGmXSOEI?si=hNJ_xJcZ9TdS9a02',
          title: 'Entremeio Duplo',
          description: 'Como trabalhar com entremeios de duas faces ou que conectam mais de um fio.',
          duration_min: 5
        }
    ]
  },
  {
    title: 'Trançado',
    description: 'Técnica de trança e finalização.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1j0AIvaf978ipE1yhg-lOSNIca4_9JVCm',
    imageHint: 'braiding technique',
    metadata: { lessons: 4, duration: '50 min', hasPdf: true },
    link: '/modules/trancado',
    videos: [
        {
          url: 'https://www.youtube.com/embed/aIe9vsnyy0s?si=A6ZBZJwMY8jKusRV',
          title: 'Introdução à Trança de Terços',
          description: 'Aprenda os fundamentos da técnica de trançado para um visual único.',
          duration_min: 12
        },
        {
          url: 'https://www.youtube.com/embed/sUWPaAl5a1k?si=GkgJXZcwS4OVbNan',
          title: 'Trançado com Fio Encerado',
          description: 'Passo a passo detalhado para criar terços trançados com fio encerado.',
          duration_min: 15
        },
        {
          url: 'https://www.youtube.com/embed/b4hNKdVFgmw?si=Ki89f6XQW-qaQSVs',
          title: 'Acabamento do Terço Trançado',
          description: 'Como finalizar o terço trançado de forma segura e com um acabamento perfeito.',
          duration_min: 13
        },
        {
          url: 'https://www.youtube.com/embed/Dx0MRPnbqP8?si=0ouada1A2o995V02',
          title: 'Variações de Trançado',
          description: 'Explore diferentes padrões e estilos de trança para diversificar suas peças.',
          duration_min: 10
        }
    ]
  },
  {
    title: 'Casal',
    description: 'Conjuntos combinando (ele/ela).',
    imageSrc: 'https://drive.google.com/uc?export=view&id=14z3O_OORnQtvsoqVf99txm4B3FPUzD_j',
    imageHint: 'couples set',
    metadata: { lessons: 3, duration: '35 min', hasPdf: false },
    link: '/modules/casal',
    videos: [
        {
          url: 'https://www.youtube.com/embed/No-Lg7xahzg?si=c8mGixTSmu5KHW6y',
          title: 'Conceito de Terços para Casal',
          description: 'Ideias e inspirações para criar conjuntos de terços que se complementam.',
          duration_min: 10
        },
        {
          url: 'https://www.youtube.com/embed/V1o_KFi1530?si=zXIT7_kr2pYCB_2U',
          title: 'Montagem do Terço Masculino',
          description: 'Passo a passo para um modelo de terço com design sóbrio e elegante para ele.',
          duration_min: 13
        },
        {
          url: 'https://www.youtube.com/embed/QxAe1kKL8WE?si=BSQEmJlYXtzdjTiv',
          title: 'Montagem do Terço Feminino',
          description: 'Como criar um terço delicado que harmonize com o modelo masculino, para ela.',
          duration_min: 12
        }
    ]
  },
  {
    title: 'Pérolas',
    description: 'Terço de pérolas com fio nylon.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1_CXPZ32kzA-r3qtzxnrrjLNrcYiAP0r_',
    imageHint: 'pearl rosary',
    metadata: { lessons: 7, duration: '40 min', hasPdf: true },
    link: '/modules/perolas',
    videos: [
        {
          url: 'https://www.youtube.com/embed/aMuyjh06fQ8?si=xG3QiZPouk7gr_XC',
          title: 'Introdução ao Terço de Pérolas',
          description: 'Os materiais e técnicas específicas para trabalhar com pérolas e fio de nylon.',
          duration_min: 5
        },
        {
          url: 'https://www.youtube.com/embed/j06vxsRogV4?si=dzMgxC7qTEPaAjsG',
          title: 'Nó entre as Pérolas',
          description: 'Aprenda a fazer o nó de segurança entre cada pérola, uma técnica clássica e elegante.',
          duration_min: 8
        },
        {
          url: 'https://www.youtube.com/embed/fLTLN9pu8nk?si=rqk8C8egq3XG1csE',
          title: 'Montagem dos Mistérios',
          description: 'Passo a passo para montar as dezenas do terço de pérolas.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/nSohSIcbNpQ?si=udMm5le_mQqYgbuh',
          title: 'União do Terço',
          description: 'Como unir as partes do terço de forma correta e segura.',
          duration_min: 5
        },
        {
          url: 'https://www.youtube.com/embed/gOydeDwXqbo?si=gjq3oEx9DqdqDqbE',
          title: 'Fixando o Entremeio',
          description: 'Técnicas para fixar o entremeio no terço de pérolas.',
          duration_min: 5
        },
        {
          url: 'https://www.youtube.com/embed/ga94Tb7t9UQ?si=li84L_1LGirSeNqa',
          title: 'Fixando a Cruz',
          description: 'O método correto para prender a cruz, finalizando o corpo do terço.',
          duration_min: 5
        },
        {
          url: 'https://www.youtube.com/embed/uY9WL1fx648?si=_HD_c4ZPPRvBVUD7',
          title: 'Dicas de Acabamento',
          description: 'Dicas finais para um acabamento impecável no seu terço de pérolas.',
          duration_min: 5
        }
    ]
  },
  {
    title: 'Nó Franciscano',
    description: 'Passo a passo do nó tradicional.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1op9eRPgaTwycDMUAICXbBrOhOJ5_K-BK',
    imageHint: 'franciscan knot',
    metadata: { lessons: 1, duration: '60 min', hasPdf: true },
    link: '/modules/no-franciscano',
    videos: [
      {
        url: 'https://www.youtube.com/embed/kFs1NkEGyts?si=TgDtLcuGTmqZsMlS',
        title: 'Dominando o Nó Franciscano',
        description: 'Um guia completo e detalhado para você aprender de vez a fazer o nó franciscano perfeito.',
        duration_min: 60
      }
    ]
  },
  {
    title: 'Noiva',
    description: 'Modelos especiais para noivas.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1rSkFNBEe8ukBUo95zNYfyKKJJ5fDAAmQ',
    imageHint: 'bridal rosary',
    metadata: { lessons: 3, duration: '55 min', hasPdf: false },
    link: '/modules/noiva',
    videos: [
        {
          url: 'https://www.youtube.com/embed/W5okZR8SQhk?si=lY4Go_ZoaKNiUbtW',
          title: 'Terço de Noiva Clássico',
          description: 'Aprenda a criar um terço de noiva atemporal com pérolas e cristais.',
          duration_min: 20
        },
        {
          url: 'https://www.youtube.com/embed/m0--YA4mi7Q?si=1hsEPGvN3eQ2mPUO',
          title: 'Modelo com Detalhes em Prata',
          description: 'Como incorporar elementos em prata para um terço de noiva sofisticado.',
          duration_min: 18
        },
        {
          url: 'https://www.youtube.com/embed/TluusZc0ugw?si=zI14xvXXC9O189xD',
          title: 'Terço Buquê',
          description: 'Uma técnica especial para criar um terço que pode ser usado como ou junto ao buquê.',
          duration_min: 17
        }
    ]
  },
  {
    title: 'Devocional',
    description: 'Terços temáticos e cores litúrgicas.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1Yhh_h0VmJCFSJQXzNrY4wEtdqf-4xxot',
    imageHint: 'devotional themes',
    metadata: { lessons: 3, duration: '70 min', hasPdf: true },
    link: '/modules/devocional',
    videos: [
        {
          url: 'https://www.youtube.com/embed/8xafqNrwGj8?si=mblXBEgrmIAk7AnM',
          title: 'Terço de São Miguel Arcanjo',
          description: 'Aprenda a montar o terço devocional a São Miguel, com as cores e contas específicas.',
          duration_min: 25
        },
        {
          url: 'https://www.youtube.com/embed/NGQtOyA6Qh4?si=jQ03ZgbmZYxkYvT-',
          title: 'Terço das Santas Chagas',
          description: 'Passo a passo para criar o terço das Santas Chagas, um modelo de grande devoção.',
          duration_min: 25
        },
        {
          url: 'https://www.youtube.com/embed/iavE1iX-Kls?si=JqsJ5LN5B7d0VA8o',
          title: 'As Cores Litúrgicas',
          description: 'Entenda o significado das cores litúrgicas e como aplicá-las em terços temáticos.',
          duration_min: 20
        }
    ]
  },
  {
    title: 'Pulseira',
    description: 'Terço de pulso (ajuste e travas).',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1WachP1o4pYv_GmVjYUzgN4f2hvJJszWQ',
    imageHint: 'rosary bracelet',
    metadata: { lessons: 4, duration: '25 min', hasPdf: false },
    link: '/modules/pulseira',
    videos: [
        {
          url: 'https://www.youtube.com/embed/iakuZwByd6k?si=hPCv2FAG3_ooyJkv',
          title: 'Pulseira com Fecho Ajustável',
          description: 'Crie uma pulseira de terço com um prático fecho ajustável.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/xyRJn4VjFuY?si=bOxUXjK04ZzdLcMU',
          title: 'Modelo com Fio de Silicone',
          description: 'Como fazer uma pulseira elástica, fácil de colocar e tirar.',
          duration_min: 6
        },
        {
          url: 'https://www.youtube.com/embed/DyVTWh0-1tE?si=EIABSECGQBboQUhj',
          title: 'Pulseira com Berloques',
          description: 'Adicione pingentes e berloques para personalizar suas pulseiras de terço.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/WbB4-2VTA50?si=wQ5TU3Kj4j1lhIax',
          title: 'Acabamento com Terminais',
          description: 'Use terminais e fechos de joalheria para um acabamento profissional.',
          duration_min: 5
        }
    ]
  },
  {
    title: 'Carro',
    description: 'Modelos para retrovisor (segurança e medidas).',
    imageSrc: 'https://drive.google.com/uc?export=view&id=18DCzAujGjNhGrWH84AGT_lB5AiOsKmnw',
    imageHint: 'car rosary',
    metadata: { lessons: 3, duration: '20 min', hasPdf: false },
    link: '/modules/carro',
    videos: [
        {
          url: 'https://www.youtube.com/embed/MMJfVLtmZ0k?si=MV3GqCWnXbz1q_2W',
          title: 'Dezena para Retrovisor',
          description: 'Aprenda a fazer um terço de carro (dezena) com o tamanho ideal para o retrovisor.',
          duration_min: 8
        },
        {
          url: 'https://www.youtube.com/embed/73xEM4c4fNA?si=VxCJa2_eUhBIDfRl',
          title: 'Modelo com Fecho de Imã',
          description: 'Crie um modelo prático com fecho de imã, fácil de instalar no retrovisor.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/2ne2mnv3iEY?si=gkas_QrUfwjjcKbL',
          title: 'Dicas de Segurança e Materiais',
          description: 'Escolha materiais que não arranhem o painel e não obstruam a visão do motorista.',
          duration_min: 5
        }
    ]
  },
  {
    title: 'Lembrancinha',
    description: 'Produção em volume (batizado, primeira comunhão).',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1efziHYEAy-HfNQeV1jH9najZ87iRD5Q1',
    imageHint: 'party favors',
    metadata: { lessons: 2, duration: '40 min', hasPdf: true },
    link: '/modules/lembrancinha',
    videos: [
        {
          url: 'https://www.youtube.com/embed/fmT1grLrxaI?si=8lYT4Ueup1-letSs',
          title: 'Mini Terços para Lembrancinha',
          description: 'Aprenda a produzir dezenas e mini terços de forma rápida e eficiente para eventos.',
          duration_min: 22
        },
        {
          url: 'https://www.youtube.com/embed/UoEcpTDfveo?si=QlMXQYsWlkoac_wC',
          title: 'Embalagens Criativas',
          description: 'Ideias de embalagens econômicas e charmosas para suas lembrancinhas.',
          duration_min: 18
        }
    ]
  },
  {
    title: 'Chaveiro',
    description: 'Mini terços/decenários para chaveiro.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1THiKqIHF3jtUqWfb1xJ36xiuRBCTOfle',
    imageHint: 'keychain rosary',
    metadata: { lessons: 2, duration: '15 min', hasPdf: false },
    link: '/modules/chaveiro',
    videos: [
        {
          url: 'https://www.youtube.com/embed/l--F_27lM7U?si=6BFZjNekPdTc02Ug',
          title: 'Chaveiro de Dezena Simples',
          description: 'Um modelo rápido e fácil de fazer, perfeito para iniciantes e vendas em volume.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/BJkIpUX8rcM?si=et6FtdNJgDTNpqZB',
          title: 'Chaveiro com Nome',
          description: 'Personalize chaveiros de terço com nomes, uma ótima opção para presentes.',
          duration_min: 8
        }
    ]
  },
  {
    title: 'Celular',
    description: 'Modelo Strap Celular (fixação e acabamento).',
    imageSrc: 'https://drive.google.com/uc?export=view&id=13xlM_nj6sSQHjjDybBKDKqZZZPRq8F5e',
    imageHint: 'phone strap',
    metadata: { lessons: 3, duration: '20 min', hasPdf: false },
    link: '/modules/celular',
    videos: [
        {
          url: 'https://www.youtube.com/embed/_PNl2uYoYfw?si=zXvVpPVydnf8TiwX',
          title: 'Strap de Celular Básico',
          description: 'Aprenda a fazer o phone strap, o acessório do momento, em versão devocional.',
          duration_min: 8
        },
        {
          url: 'https://www.youtube.com/embed/2ztIXGstRz8?si=zx1Z-Fm8oXr9WLEX',
          title: 'Strap com Nome e Pingentes',
          description: 'Personalize o strap com nomes e pingentes temáticos.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/YL4aJjGSJ0U?si=Zs1xVrXZCYMkFYU9',
          title: 'Nó de Fixação Seguro',
          description: 'Como fazer o nó que prende o strap na capinha do celular de forma segura.',
          duration_min: 5
        }
    ]
  },
];

export const bonuses: Bonus[] = [
  {
    title: 'Como Precificar suas Peças',
    description: 'Planilha completa + guia simples para precificação.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1zN1B5xAXEjSxZgd9fQnODCdxjx6QIMI_',
    imageHint: 'pricing guide',
    metadata: { lessons: 2, duration: '28 min', hasPdf: true },
    link: '/bonus/como-precificar-suas-pecas',
    videos: [
      {
        url: 'https://www.youtube.com/embed/2HIywMhs7eg?si=GgcFR7dyzU3UZjC0',
        title: 'Fundamentos da Precificação',
        description: 'Como calcular o preço justo: custos, margem e posicionamento no mercado',
        duration_min: 17
      },
      {
        url: 'https://www.youtube.com/embed/F8Er3sRjytE?si=bW2tIMi4cPU7XUku',
        title: 'Usando a Planilha Automática',
        description: 'Um tour pela planilha que vai automatizar seus cálculos de preço.',
        duration_min: 11,
        materials: [
          {
            title: 'Planilha Automática de Precificação',
            url: 'https://docs.google.com/spreadsheets/d/11gM2mDHJ9WlYyZT6_2afi7tm6pPPmznJ/edit?gid=789276910#gid=789276910'
          }
        ]
      }
    ]
  },
  {
    title: 'Como Tirar Fotos que Vendem',
    description: 'Luz, enquadramento e edição rápida.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1nEDwOcJqQdXtX2j2Hx21cDayueWYLKJv',
    imageHint: 'product photography',
    metadata: { lessons: 1, duration: '45 min', hasPdf: true },
    link: '/bonus/como-tirar-fotos-que-vendem',
    videos: [
      {
        url: 'https://www.youtube.com/embed/IdpCbWQjRi8?si=o5b8DuIMoA7ZHByE',
        title: 'Fotografia de Produtos com o Celular',
        description: 'Dicas práticas de iluminação, cenário e ângulos para criar fotos incríveis dos seus terços usando apenas o seu celular.',
        duration_min: 45
      }
    ]
  },
  {
    title: 'Embalagens',
    description: 'Como embalar e apresentar seus terços de forma profissional.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1aaohDyzu3oRinohF6JwqU-jnHZhZHnvk',
    imageHint: 'packaging ideas',
    metadata: { lessons: 4, duration: '25 min', hasPdf: true },
    link: '/bonus/embalagens',
    videos: [
        {
          url: 'https://www.youtube.com/embed/lxlPFel08Kk?si=fM_p4kLyMLQXXZ7S',
          title: 'Embalagem Econômica e Charmosa',
          description: 'Ideias para embalagens de baixo custo que valorizam seu produto.',
          duration_min: 7
        },
        {
          url: 'https://www.youtube.com/embed/LRxDDDIzjB8?si=xZpXBugb4jt7lGxV',
          title: 'Caixinhas para Presente',
          description: 'Como montar caixas de presente que agregam valor à sua peça.',
          duration_min: 6
        },
        {
          url: 'https://www.youtube.com/embed/TQYnotsL3Ps?si=7exL4uUdSnPzrfBn',
          title: 'Saquinhos de Organza e Veludo',
          description: 'Dicas para usar saquinhos de tecido como uma opção elegante de embalagem.',
          duration_min: 6
        },
        {
          url: 'https://www.youtube.com/embed/gBus90pqTjU?si=2SbT4hbE0pkWj6En',
          title: 'Etiquetas e Tags Personalizadas',
          description: 'Como criar e usar etiquetas para fortalecer sua marca.',
          duration_min: 6
        }
    ]
  },
  {
    title: 'Grupo VIP de Alunas',
    description: 'Acesso exclusivo no WhatsApp com suporte.',
    imageSrc: 'https://drive.google.com/uc?export=view&id=1EcjHndsEM64EmpLMV9isGrHZAdHWVTss',
    imageHint: 'community group',
    link: '/bonus/grupo-vip-de-alunas',
    videos: ['dummy'], // Add a dummy video to force page generation
    metadata: { hasPdf: false, lessons: 0, duration: '0 min' },
  },
];
