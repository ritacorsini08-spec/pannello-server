export default function Riepilogo({
  totale,
  online,
  offline,
  ok,
  attenzione,
  critici,
  cpuMedia
}) {
  const caselle = [
    { etichetta: "Server totali", numero: totale },
    { etichetta: "Online", numero: online },
    { etichetta: "Offline", numero: offline },
    { etichetta: "OK", numero: ok },
    { etichetta: "Attenzione", numero: attenzione },
    { etichetta: "Critici", numero: critici },
    { etichetta: "CPU media", numero: `${cpuMedia}%` }
  ];

  return (
    <section className="riepilogo">
      {caselle.map((casella, index) => (
        <div className="casella" key={index}>
          <span className="numero">{casella.numero}</span>
          <span className="etichetta">{casella.etichetta}</span>
        </div>
      ))}
    </section>
  );
}