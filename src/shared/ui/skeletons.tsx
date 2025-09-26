export function TodoListSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="p-4 border border-gray-200 rounded-lg shadow-sm animate-pulse">
          <div className="flex space-x-3">
            <div className="h-4 w-4 bg-gray-300 rounded mt-1"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
            <div className="flex space-x-2">
              <div className="h-6 w-16 bg-gray-300 rounded"></div>
              <div className="h-6 w-6 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TodoFormSkeleton() {
  return (
    <div className="max-w-md mx-auto p-6 space-y-4 animate-pulse">
      <div className="h-8 bg-gray-300 rounded w-1/2"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-300 rounded w-1/4"></div>
        <div className="h-10 bg-gray-300 rounded"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-300 rounded w-1/4"></div>
        <div className="h-20 bg-gray-300 rounded"></div>
      </div>
      <div className="h-10 bg-gray-300 rounded"></div>
    </div>
  );
}
