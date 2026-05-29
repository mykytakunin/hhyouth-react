import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title:'HHYOUTH — подростковое медиа Гамбурга', description:'Альтернативное русскоязычное медиа о подростковой жизни, событиях и людях Гамбурга.' };

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="ru"><body>{children}</body></html>;
}
