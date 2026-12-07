/** A picture of public/photos. Until the file is there, the box shows the name it expects. */
export function Photo({ file, alt, className = '' }: { file: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-clip bg-card-2 ${className}`}>
      <span className="absolute inset-0 grid place-items-center p-3 text-center text-sm text-muted" aria-hidden>photos/{file}</span>
      <img src={`/photos/${file}`} alt={alt} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} className="absolute inset-0 size-full object-cover" />
    </div>
  );
}
