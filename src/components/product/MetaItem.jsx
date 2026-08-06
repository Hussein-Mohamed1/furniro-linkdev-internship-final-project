export default function MetaItem({ title, value, children }) {
  return (
    <div className="flex gap-3 text-base text-text-footer">
      <span className="mr-0.5 min-w-18.75">{title}</span>

      <span>:</span>

      {children ?? <span>{value}</span>}
    </div>
  );
}
