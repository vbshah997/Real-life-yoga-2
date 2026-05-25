export default function Logo({ size = 56, showText = true }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.png"
        alt="Real Life Yoga"
        width={size}
        height={size}
        className="rounded-full object-contain"
        style={{ width: size, height: size }}
      />
      {showText && (
        <div className="hidden sm:block">
          <div className="font-display text-xl font-bold text-maroon leading-tight italic">Real Life Yoga</div>
          <div className="text-[10px] text-gold-deep tracking-widest uppercase font-medium">આરોગ્ય • આનંદ • શાંતિ</div>
        </div>
      )}
    </div>
  )
}
