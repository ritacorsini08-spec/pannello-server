import SchedaServer from "./SchedaServer";

export default function ServerInEvidenza({ server }) {
  return (
    <section className="evidenza">
      <h2>Server cercato</h2>

      {server ? (
        <SchedaServer server={server} />
      ) : (
        <p className="non-trovato">Server non trovato.</p>
      )}
    </section>
  );
}