import { createContext, use, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
export type Details = Readonly<Record<string, string>>;
interface Shown {
  title: string;
  /** The box's place in the drawing, from 0 to 1, so the note moves with it at any size. */
  x: number;
  top: number;
  bottom: number;
}
interface DrawingState {
  details: Details;
  shown: Shown | null;
  /** Tab reaches one box in the drawing. The arrow keys move to the others. */
  stop: string;
  noteId: string;
  show: (box: Shown) => void;
  hide: (soon?: boolean) => void;
  size: { width: number; height: number };
}
const DrawingContext = createContext<DrawingState | null>(null);
export function Drawing({
  id,
  shape,
  width,
  height,
  title,
  description,
  details,
  children,
}: {
  id: string;
  shape: 'wide' | 'tall';
  width: number;
  height: number;
  title: string;
  description: string;
  details: Details;
  children: ReactNode;
}) {
  const [shown, setShown] = useState<Shown | null>(null);
  const [stop, setStop] = useState(Object.keys(details)[0]);
  const frame = useRef<HTMLDivElement>(null),
    timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = (box: Shown) => {
    clearTimeout(timer.current);
    setShown(box);
    setStop(box.title);
  };
  // The short wait lets the pointer cross from the box to its note without closing it.
  const hide = (soon = false) => {
    clearTimeout(timer.current);
    if (soon) timer.current = setTimeout(() => setShown(null), 120);
    else setShown(null);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const open = Boolean(shown);
  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!(event.target as Element).closest?.('.diagram-box, .diagram-note')) setShown(null);
    };
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setShown(null);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  function move(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    const boxes = [...frame.current!.querySelectorAll<SVGGElement>('.diagram-box')];
    const now = boxes.indexOf((event.target as Element).closest<SVGGElement>('.diagram-box')!);
    event.preventDefault();
    boxes[(now + step + boxes.length) % boxes.length]?.focus();
  }
  // Boxes near the bottom show their note above, so it stays inside the drawing.
  const above = shown !== null && shown.bottom > 0.7;
  const noteId = id + '-note';
  return (
    <DrawingContext value={{ details, shown, stop, noteId, show, hide, size: { width, height } }}>
      <div className={'diagram diagram-' + shape} ref={frame} onKeyDown={move}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-desc`}
        >
          <title id={`${id}-title`}>{title}</title>
          <desc id={`${id}-desc`}>{description}</desc>
          {children}
        </svg>
        {shown && (
          <div
            key={shown.title}
            id={noteId}
            role="tooltip"
            className={above ? 'diagram-note above' : 'diagram-note'}
            style={{
              ['--x' as string]: `${shown.x * 100}%`,
              top: above ? undefined : `${shown.bottom * 100}%`,
              bottom: above ? `${(1 - shown.top) * 100}%` : undefined,
            }}
            onPointerEnter={() => clearTimeout(timer.current)}
            onPointerLeave={() => hide(true)}
          >
            <p>{details[shown.title]}</p>
          </div>
        )}
      </div>
    </DrawingContext>
  );
}
export function Box({
  x,
  y,
  width,
  height,
  title,
  tone,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  /** A dry-run box has a dashed border, so it reads as not live without relying on colour. */
  tone?: 'accent' | 'safe' | 'dry-run';
}) {
  const drawing = use(DrawingContext)!;
  const { size, noteId } = drawing;
  const middle = x + width / 2,
    open = drawing.shown?.title === title;
  const show = () =>
    drawing.show({
      title,
      x: middle / size.width,
      top: y / size.height,
      bottom: (y + height) / size.height,
    });
  // Touch has no hover: a tap opens the note, and a second tap closes it.
  const tap = useRef(false);
  const press = (event: PointerEvent) => {
    tap.current = event.pointerType !== 'mouse' && open;
  };
  return (
    <g
      className={['diagram-box', tone, open && 'open'].filter(Boolean).join(' ')}
      role="button"
      tabIndex={drawing.stop === title ? 0 : -1}
      aria-label={title}
      aria-describedby={open ? noteId : undefined}
      onPointerEnter={(event) => event.pointerType === 'mouse' && show()}
      onPointerLeave={(event) => event.pointerType === 'mouse' && drawing.hide(true)}
      onPointerDown={press}
      onClick={() => {
        if (tap.current) drawing.hide();
        else show();
        tap.current = false;
      }}
      onFocus={() => !tap.current && show()}
      onBlur={() => drawing.hide(true)}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (open) drawing.hide();
        else show();
      }}
    >
      <rect x={x} y={y} width={width} height={height} rx={10} />
      <text className="diagram-title" x={middle} y={y + height / 2 + 5}>
        {title}
      </text>
    </g>
  );
}
// Every drawing defines its own arrowhead, because a hidden drawing can't lend one.
export function Arrowhead({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path className="diagram-head" d="M0 0 10 5 0 10z" />
      </marker>
    </defs>
  );
}
export function Arrow({ d, head, dryRun }: { d: string; head: string; dryRun?: boolean }) {
  return (
    <path
      className={dryRun ? 'diagram-arrow dry-run' : 'diagram-arrow'}
      d={d}
      markerEnd={`url(#${head})`}
    />
  );
}
export function Label({
  x,
  y,
  end,
  children,
}: {
  x: number;
  y: number;
  end?: boolean;
  children: string;
}) {
  return (
    <text className={end ? 'diagram-label diagram-end' : 'diagram-label'} x={x} y={y}>
      {children}
    </text>
  );
}
