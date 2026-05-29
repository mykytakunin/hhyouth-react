export type Person = {
  name: string;
  role: string;
  district: string;
  fact: string;
  image: string;
};

export const people: Person[] = [
  { name:'Нико', role:'диджей / продюсер', district:'St. Pauli', fact:'собирает сеты из треков, которые звучат как мокрый асфальт', image:'/images/crops/person-niko.jpeg' },
  { name:'Лина Void', role:'музыкант', district:'Altona', fact:'пишет песни так, будто город гудит внутри гитары', image:'/images/crops/person-lina.jpeg' },
  { name:'Jules', role:'фотограф', district:'Wilhelmsburg', fact:'снимает людей так, будто они уже стали частью архива', image:'/images/crops/person-jules.jpeg' },
  { name:'Moritz', role:'скейтер', district:'Ottensen', fact:'знает больше углов города, чем Google Maps, бедный Google', image:'/images/crops/person-moritz.jpeg' },
  { name:'Violet', role:'визуальный художник', district:'St. Georg', fact:'делает постеры, которые хочется украсть, но мы цивилизованные', image:'/images/crops/person-violet.jpeg' }
];
