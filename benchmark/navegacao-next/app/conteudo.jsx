export default function Conteudo({ destino }) {
  return (
    <main>
      <h1 tabIndex={-1}>{destino.titulo}</h1>
      <p>{destino.descricao}</p>
      <details>
        <summary>Sobre este portal</summary>
        <p>Vila Clara é um município fictício. As informações deste portal são exemplos.</p>
      </details>
    </main>
  );
}
