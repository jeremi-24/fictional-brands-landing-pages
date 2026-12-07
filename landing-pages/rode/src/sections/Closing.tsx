import { Photo } from '../components/Photo';
import { Label, Title } from '../components/ui';
import { CONTACT, PHOTOS } from '../content/site';
import { useSite } from '../content/useSite';

export function Closing() {
  const { closing } = useSite();
  return (
    <section className="flex flex-1 bg-bg px-3 pt-4 sm:px-5">
      <div className="on-dark mx-auto grid w-full max-w-7xl overflow-clip rounded-frame bg-band text-band-fg lg:grid-cols-2">
        <Photo file={PHOTOS.closing} alt={closing.alt} className="reveal min-h-64 lg:min-h-0" />
        <div className="flex flex-col justify-center px-6 py-12 lg:px-14 lg:py-6">
          <Label>{closing.label}</Label>
          <div className="max-w-xl"><Title>{closing.title}</Title></div>
          <p className="mt-3 max-w-md text-band-fg/75">{closing.text}</p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-5">
            <a href={CONTACT} className="btn bg-accent text-accent-fg">{closing.primary}</a>
            <a href="#suivi" className="btn bg-band-fg/10 inset-ring inset-ring-band-fg/25">{closing.secondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
