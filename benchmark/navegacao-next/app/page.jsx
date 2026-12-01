import Conteudo from './conteudo';
import { destinos, metadados } from './destinos';

const inicio = destinos[0];

export const metadata = metadados(inicio);

export default function Inicio() {
  return <Conteudo destino={inicio} />;
}
