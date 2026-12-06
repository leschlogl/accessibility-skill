import './style.css';

export const metadata = { title: 'Encontro — Descobrir', description: 'Protótipo fictício de aplicativo de namoro.' };

export default function Layout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
