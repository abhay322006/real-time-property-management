export default function TableSkeleton() {
  return (
    <div className="space-y-4">

      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="h-16 rounded-xl bg-gray-200 animate-pulse"
        />
      ))}

    </div>
  );
}