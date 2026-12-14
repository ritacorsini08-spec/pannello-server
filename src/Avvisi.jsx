export default function Avvisi({ avvisi }) {
  return (
    <section className={`avvisi ${avvisi.length === 0 ? "avvisi-vuoto" : ""}`}>
      <h2>Avvisi</h2>

      {avvisi.length === 0 ? (
        <p>Nessun avviso presente.</p>
      ) : (
        <ul>
          {avvisi.map((avviso, index) => (
            <li key={index}>{avviso}</li>
          ))}
        </ul>
      )}
    </section>
  );
}