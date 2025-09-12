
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
        'https://www.youtube.com/embed/VtvKkbRXoEY?si=A6Kx2dv71dwnSzPi'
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
        'https://www.youtube.com/embed/pbb28Qt6di0?si=vT58UWTeLauC2r9o',
        'https://www.youtube.com/embed/pSTqZC0O4bU?si=RCTMOFUb5lxrZ_sU',
        'https://www.youtube.com/embed/xikynN0te3k?si=1N2Kxv7Dniew8O2K'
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
        'https://www.youtube.com/embed/GL5CkSKpYh8?si=jyeqG2foAWXrj5hn',
        'https://www.youtube.com/embed/88TjXc2NJdQ?si=c8zXgM6qBOnzQhQN',
        'https://www.youtube.com/embed/88TjXc2NJdQ?si=r659DOuXfSnhq_Uy',
        'https://www.youtube.com/embed/G0akDlJCoT8?si=LMqAJ8EVs1oiz8r5'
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
        'https://www.youtube.com/embed/0Vr9FoN2L2U?si=jvXkbMKQ5ZdaZrSv',
        'https://www.youtube.com/embed/eDUCm1xL93A?si=CKAuvPDgOrQ6UlbU',
        'https://www.youtube.com/embed/gK3SGmXSOEI?si=hNJ_xJcZ9TdS9a02'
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
        'https://www.youtube.com/embed/aIe9vsnyy0s?si=A6ZBZJwMY8jKusRV',
        'https://www.youtube.com/embed/sUWPaAl5a1k?si=GkgJXZcwS4OVbNan',
        'https://www.youtube.com/embed/b4hNKdVFgmw?si=Ki89f6XQW-qaQSVs',
        'https://www.youtube.com/embed/Dx0MRPnbqP8?si=0ouada1A2o995V02'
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
        'https://www.youtube.com/embed/No-Lg7xahzg?si=c8mGixTSmu5KHW6y',
        'https://www.youtube.com/embed/V1o_KFi1530?si=zXIT7_kr2pYCB_2U',
        'https://www.youtube.com/embed/QxAe1kKL8WE?si=BSQEmJlYXtzdjTiv'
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
        'https://www.youtube.com/embed/aMuyjh06fQ8?si=xG3QiZPouk7gr_XC',
        'https://www.youtube.com/embed/j06vxsRogV4?si=dzMgxC7qTEPaAjsG',
        'https://www.youtube.com/embed/fLTLN9pu8nk?si=rqk8C8egq3XG1csE',
        'https://www.youtube.com/embed/nSohSIcbNpQ?si=udMm5le_mQqYgbuh',
        'https://www.youtube.com/embed/gOydeDwXqbo?si=gjq3oEx9DqdqDqbE',
        'https://www.youtube.com/embed/ga94Tb7t9UQ?si=li84L_1LGirSeNqa',
        'https://www.youtube.com/embed/uY9WL1fx648?si=_HD_c4ZPPRvBVUD7'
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
        'https://www.youtube.com/embed/kFs1NkEGyts?si=TgDtLcuGTmqZsMlS'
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
        'https://www.youtube.com/embed/W5okZR8SQhk?si=lY4Go_ZoaKNiUbtW',
        'https://www.youtube.com/embed/m0--YA4mi7Q?si=1hsEPGvN3eQ2mPUO',
        'https://www.youtube.com/embed/TluusZc0ugw?si=zI14xvXXC9O189xD'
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
        'https://www.youtube.com/embed/8xafqNrwGj8?si=mblXBEgrmIAk7AnM',
        'https://www.youtube.com/embed/NGQtOyA6Qh4?si=jQ03ZgbmZYxkYvT-',
        'https://www.youtube.com/embed/iavE1iX-Kls?si=JqsJ5LN5B7d0VA8o'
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
        'https://www.youtube.com/embed/iakuZwByd6k?si=hPCv2FAG3_ooyJkv',
        'https://www.youtube.com/embed/xyRJn4VjFuY?si=bOxUXjK04ZzdLcMU',
        'https://www.youtube.com/embed/DyVTWh0-1tE?si=EIABSECGQBboQUhj',
        'https://www.youtube.com/embed/WbB4-2VTA50?si=wQ5TU3Kj4j1lhIax'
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
        'https://www.youtube.com/embed/MMJfVLtmZ0k?si=MV3GqCWnXbz1q_2W',
        'https://www.youtube.com/embed/73xEM4c4fNA?si=VxCJa2_eUhBIDfRl',
        'https://www.youtube.com/embed/2ne2mnv3iEY?si=gkas_QrUfwjjcKbL'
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
        'https://www.youtube.com/embed/fmT1grLrxaI?si=8lYT4Ueup1-letSs',
        'https://www.youtube.com/embed/UoEcpTDfveo?si=QlMXQYsWlkoac_wC'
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
        'https://www.youtube.com/embed/l--F_27lM7U?si=6BFZjNekPdTc02Ug',
        'https://www.youtube.com/embed/BJkIpUX8rcM?si=et6FtdNJgDTNpqZB'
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
        'https://www.youtube.com/embed/_PNl2uYoYfw?si=zXvVpPVydnf8TiwX',
        'https://www.youtube.com/embed/2ztIXGstRz8?si=zx1Z-Fm8oXr9WLEX',
        'https://www.youtube.com/embed/YL4aJjGSJ0U?si=Zs1xVrXZCYMkFYU9'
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
        'https://www.youtube.com/embed/IdpCbWQjRi8?si=o5b8DuIMoA7ZHByE'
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
        'https://www.youtube.com/embed/lxlPFel08Kk?si=fM_p4kLyMLQXXZ7S',
        'https://www.youtube.com/embed/LRxDDDIzjB8?si=xZpXBugb4jt7lGxV',
        'https://www.youtube.com/embed/TQYnotsL3Ps?si=7exL4uUdSnPzrfBn',
        'https://www.youtube.com/embed/gBus90pqTjU?si=2SbT4hbE0pkWj6En'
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
