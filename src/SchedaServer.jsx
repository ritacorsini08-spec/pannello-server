import BadgeStato from "./BadgeStato";
import { statoServer } from "./calcoli";

export default function SchedaServer({ server }) {
  const stato = statoServer(server);

  return (
    <article className={`scheda scheda-${stato}`}>
      <h3>
        {server.nome} <BadgeStato stato={stato} />
      </h3>

      <p className="ruolo">{server.ruolo} · {server.sede}</p>
      <p>IP: {server.ip}</p>

      <p>
        CPU: {server.online ? `${server.cpu}%` : "—"}
        {" · "}
        Latenza: {server.online ? `${server.latenza} ms` : "—"}
      </p>

      <p>
        Servizi: {server.servizi.length > 0
          ? server.servizi.join(", ")
          : "nessuno"}
      </p>

      {server.manutenzione && (
        <p>
          Manutenzione {server.manutenzione.data}:{" "}
          {server.manutenzione.motivo}
        </p>
      )}
    </article>
  );
}