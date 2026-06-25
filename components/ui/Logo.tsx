import TreeMark from './TreeMark';

/* TODO: заменить на реальный логотип */
export default function Logo() {
  return (
    <span className="flex select-none items-center gap-3" aria-label="Sandal">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cocoa-800">
        <TreeMark className="h-7 w-7 text-gold" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-2xl font-semibold tracking-[0.12em] text-gold">
          Sandal
        </span>
        <span className="-mt-0.5 text-[9px] font-bold uppercase tracking-[0.32em] text-ivory/60">
          Cafe · Кокшетау
        </span>
      </span>
    </span>
  );
}
