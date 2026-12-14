import "./App.css";

import { sistema, servers, avvisi } from "./dati";

import {
  contaPerStato,
  cpuMedia,
  piuLento,
  trovaServer
} from "./calcoli";

import Intestazione from "./Intestazione";
import Riepilogo from "./Riepilogo";
import GrigliaServer from "./GrigliaServer";
import ServerInEvidenza from "./ServerInEvidenza";
import Avvisi from "./Avvisi";

export default function App() {
  const totale = servers.length;

  const online = servers.filter(server => server.online).length;
  const offline = totale - online;

  const ok = contaPerStato(servers, "ok");
  const attenzione = contaPerStato(servers, "attenzione");
  const critici = contaPerStato(servers, "critico");

  const media = cpuMedia(servers);
  const lento = piuLento(servers);
  const cercato = trovaServer(servers, "db-01");

  console.log("Server totali:", totale);
  console.log("Server online:", online);
  console.log("Server offline:", offline);
  console.log("CPU media:", media);
  console.log("Server più lento:", lento);

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
      />

      <Riepilogo
        totale={totale}
        online={online}
        offline={offline}
        ok={ok}
        attenzione={attenzione}
        critici={critici}
        cpuMedia={media}
      />

      <h2>Server</h2>
      <GrigliaServer servers={servers} />

      <ServerInEvidenza server={cercato} />

      <Avvisi avvisi={avvisi} />
    </div>
  );
}