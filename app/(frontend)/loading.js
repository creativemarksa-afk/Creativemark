export default function Loading() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-[#1a1a1a]">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#ffd17a]/20 border-t-[#ffd17a] animate-spin"></div>
        <p className="text-xl text-[#ffd17a] font-medium">Loading dashboard...</p>
      </div>
    </div>
  );
}
