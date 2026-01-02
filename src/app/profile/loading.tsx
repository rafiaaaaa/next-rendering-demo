export default function LoadingProfile() {
  return (
    <section className="max-w-xl animate-pulse">
      <div className="h-6 w-32 bg-gray-200 rounded mb-6" />

      <div className="space-y-4 rounded-xl border p-6 bg-white">
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-2/3 bg-gray-200 rounded" />
        <div className="h-4 w-1/2 bg-gray-200 rounded" />
        <div className="h-4 w-1/3 bg-gray-200 rounded" />
      </div>
    </section>
  );
}
