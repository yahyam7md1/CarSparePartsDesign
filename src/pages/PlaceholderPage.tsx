type PlaceholderPageProps = {
  title: string
  description: string
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[1600px] space-y-2 bg-admin-canvas">
      <h1 className="text-base font-semibold leading-tight text-zinc-900">
        {title}
      </h1>
      <p className="max-w-prose text-[13px] leading-snug text-zinc-600" dir="auto">
        {description}
      </p>
      <div className="rounded-lg border border-dashed border-zinc-200 bg-white p-4 text-[12px] text-zinc-500">
        Placeholder — layout and navigation are ready for the next modules.
      </div>
    </div>
  )
}
