export default function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-indigo-600 rounded-lg px-2 py-1 flex items-center">
        <img
          src="/aun-logo.png"
          alt="American University of Nigeria"
          className="h-8 w-auto"
        />
      </div>
      <span className="text-slate-900 font-bold text-lg">PureNode</span>
    </div>
  );
}