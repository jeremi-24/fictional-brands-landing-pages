import { LOGO } from '../content/site';

/** Parlo's mark, a plain PNG: swap public/logo.png for your own logo. */
export function Mark({ className = 'size-7' }: { className?: string }) {
  return <img src={LOGO} alt="" width={256} height={256} className={className} />;
}
