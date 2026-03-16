export interface EvolutionEvent {
  year: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: string;
}

export const evolutionEvents: EvolutionEvent[] = [
  {
    year: 1916,
    title: 'The Beginning',
    description:
      'BMW, short for Bayerische Motoren Werke, was founded in Germany in 1916. The company initially produced aircraft engines used during World War I. These engines were known for their engineering quality and performance. After the war, BMW shifted toward motorcycles and later automobiles. This marked the beginning of one of the most iconic automotive brands in the world.',
    image: 'https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleZoom&attachment=0&dokNo=P90048461&quality=80&square=0',
    imageAlt: 'Historic BMW aircraft engine from the founding era.',
    accent: '#8ad7ff',
  },
  {
    year: 1928,
    title: 'First BMW Car',
    description:
      'In 1928 BMW entered the automobile industry after acquiring the Eisenach factory. The company began producing the BMW 3/15, also known as the Dixi. This small and simple car marked BMWs first step into automotive manufacturing. It helped the company gain experience in vehicle design and production. This milestone laid the foundation for BMWs future in the automotive industry.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/43/MHV_BMW_3-15PS_Dixi_DA2_1928_01.JPG',
    imageAlt: 'BMW 3/15, one of BMWs first production automobiles.',
    accent: '#ffffff',
  },
  {
    year: 1936,
    title: 'BMW 328',
    description:
      'The BMW 328 was introduced in 1936 and quickly became one of the most successful sports cars of its era. It was known for its lightweight design and excellent handling. The car won several major motorsport competitions across Europe. Its success helped BMW build a strong reputation for performance engineering. Even today the BMW 328 is considered one of the most legendary classic BMW cars.',
    image: 'https://car-images.bauersecure.com/wp-images/12679/050_328.jpg',
    imageAlt: 'BMW 328 sports car from 1936.',
    accent: '#dbe7ff',
  },
  {
    year: 1972,
    title: 'BMW M Division',
    description:
      'BMW created BMW Motorsport GmbH in 1972 to focus on high performance vehicles. This division developed racing technology and performance road cars. The BMW M brand soon became famous for cars that combined luxury with incredible speed and handling. Models like the M1, M3, and M5 became icons of performance driving. BMW M continues to represent the brands racing spirit.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/26/BMW_M1%2C_front_right_%28Brooklyn%29.jpg',
    imageAlt: 'BMW M1 representing the BMW M performance era.',
    accent: '#00aeef',
  },
  {
    year: 1999,
    title: 'BMW X5',
    description:
      'BMW launched the X5 in 1999 as its first luxury SUV. Unlike traditional SUVs, it was designed to drive more like a sports car. BMW introduced the term Sports Activity Vehicle to describe its sporty nature. The X5 became extremely popular and expanded BMWs global market. It also started the successful BMW X Series lineup.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/2002_BMW_X5_Sport_Automatic_4.4_Front.jpg',
    imageAlt: 'BMW X5 luxury SUV from the early X series era.',
    accent: '#7fc3ff',
  },
  {
    year: 2014,
    title: 'BMW i8',
    description:
      'The BMW i8 was introduced as a futuristic hybrid sports car combining performance with sustainability. Its lightweight carbon fiber body and advanced hybrid system made it one of the most innovative cars of its time. The i8 demonstrated BMWs commitment to future mobility and electric technology. Its design and engineering attracted worldwide attention. This model helped lead BMW toward the electric vehicle era.',
    image: 'https://assets.newatlas.com/dims4/default/6e82079/2147483647/strip/true/crop/1440x1080%2B0%2B0/resize/1280x960%21/format/webp/quality/90/?url=https%3A%2F%2Fnewatlas-brightspot.s3.amazonaws.com%2Farchive%2Fbmw-i8-review-4.jpg',
    imageAlt: 'BMW i8 hybrid sports car representing BMWs electric era.',
    accent: '#59d6ff',
  },
];
