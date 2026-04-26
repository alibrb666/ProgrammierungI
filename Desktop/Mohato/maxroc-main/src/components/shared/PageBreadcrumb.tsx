interface Props {
  parent: string;
  child: string;
}

export function PageBreadcrumb({ parent, child }: Props) {
  return (
    <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
      <span className="font-semibold text-foreground">{parent}</span>
      <span>/</span>
      <span>{child}</span>
    </div>
  );
}
