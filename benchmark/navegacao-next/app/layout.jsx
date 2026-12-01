import Navegacao from './navegacao';
import './globals.css';

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Navegacao />
        {children}
      </body>
    </html>
  );
}
