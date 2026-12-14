export default function Intestazione({ nome, aggiornato, online }) {
  return (
    <header className="intestazione">
      <h1>{nome}</h1>
      <p>
        Ultimo aggiornamento: {aggiornato} ·
        Server online: {online}
      </p>
    </header>
  );
}