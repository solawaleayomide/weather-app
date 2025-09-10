export default function Spinner() {
  return (
    // Skeleton Loader for header + temp
    <div className="w-full flex justify-between">
      <div className="space-y-2">
        <div className="h-4 w-32 bg-white/30 rounded animate-pulse"></div>
        <div className="h-3 w-24 bg-white/20 rounded animate-pulse"></div>
      </div>
      <div className="flex items-center space-x-2">
        <div className="h-12 w-12 bg-white/30 rounded-full animate-pulse"></div>
        <div className="h-8 w-16 bg-white/30 rounded animate-pulse"></div>
      </div>
    </div>
  );
}
