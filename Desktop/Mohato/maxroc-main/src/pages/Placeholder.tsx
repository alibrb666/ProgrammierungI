interface Props {
  title: string;
  description?: string;
}

export default function Placeholder({ title, description }: Props) {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        {description ??
          "This section is part of the MaxRoc seller dashboard. Content will be available soon."}
      </p>
    </div>
  );
}