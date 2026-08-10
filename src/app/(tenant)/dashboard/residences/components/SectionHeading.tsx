export default function SectionHeading({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-outfit text-[12px] font-bold text-secondary">{n}</span>
      <span className="font-outfit text-[12px] font-bold tracking-wide text-muted-foreground uppercase">
        {title}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
