export default function Loading() {
  return (
    <div className="container-page py-16">
      <div className="h-8 w-52 animate-pulse rounded bg-zinc-200" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
            <div className="aspect-[4/5] animate-pulse bg-zinc-200" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-24 animate-pulse rounded bg-zinc-200" />
              <div className="h-5 w-40 animate-pulse rounded bg-zinc-200" />
              <div className="h-5 w-20 animate-pulse rounded bg-zinc-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
