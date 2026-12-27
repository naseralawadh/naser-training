export function PageHeader({ title, lead }: { title: string; lead: string }) {
  return (
    <header className="mb-8 max-w-3xl">
      <h1 className="text-3xl font-bold leading-tight text-balance sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted">{lead}</p>
    </header>
  );
}
