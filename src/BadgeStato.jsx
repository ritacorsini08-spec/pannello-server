export default function BadgeStato({ stato }) {
  return (
    <span className={`badge badge-${stato}`}>
      {stato}
    </span>
  );
}