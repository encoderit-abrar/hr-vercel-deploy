export default function StepHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="font-outfit text-[17px] font-bold text-primary-navy-dark">
        {title}
      </h3>
      <p className="font-outfit text-[13px] text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
