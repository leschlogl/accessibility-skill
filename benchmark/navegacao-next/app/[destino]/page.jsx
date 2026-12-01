import { notFound } from 'next/navigation';
import Conteudo from '../conteudo';
import { destinos, metadados } from '../destinos';

export const dynamicParams = false;

export function generateStaticParams() {
  return destinos.slice(1).map(({ path }) => ({ destino: path.slice(1) }));
}

async function obterDestino(params) {
  const { destino } = await params;
  return destinos.find(({ path }) => path === `/${destino}`) ?? notFound();
}

export async function generateMetadata({ params }) {
  return metadados(await obterDestino(params));
}

export default async function Pagina({ params }) {
  return <Conteudo destino={await obterDestino(params)} />;
}
