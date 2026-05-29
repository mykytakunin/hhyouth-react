export type EventItem = { date: string; title: string; type: string; place: string; note: string };
export const events: EventItem[] = [
  { date:'24.05', title:'Hafenklang Fest', type:'концерт', place:'Hafenklang', note:'гитары, шум и люди, которые пришли не просто стоять у стены' },
  { date:'31.05', title:'DIY Showcase', type:'сцена', place:'Schanze', note:'локальные группы, зины и странные знакомства возле входа' },
  { date:'07.06', title:'St. Pauli Nights', type:'ночь', place:'St. Pauli', note:'маршрут по местам, где город выглядит честнее обычного' },
  { date:'15.06', title:'Underground Rave', type:'тусовка', place:'Feldstraße', note:'бас, подвал и свет, которому явно не платят за стабильность' }
];
