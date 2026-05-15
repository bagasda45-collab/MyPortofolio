export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12 text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground inline-block relative">
        {title}
        <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-primary rounded-full"></span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted-foreground text-lg">{subtitle}</p>
      )}
    </div>
  );
}
