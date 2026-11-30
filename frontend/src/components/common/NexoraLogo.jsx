import nexoraSymbol from "../../assets/nexora_symbol.png";

export default function NexoraLogo({ size = "default", showTagline = false }) {
  const sizes = {
    small: { img: "h-8 w-8", text: "text-lg", tagline: "text-[8px]" },
    default: { img: "h-10 w-10", text: "text-xl", tagline: "text-[9px]" },
    large: { img: "h-14 w-14", text: "text-2xl", tagline: "text-[10px]" },
  };

  const s = sizes[size] || sizes.default;

  return (
    <div className="flex items-center gap-2">
      <img src={nexoraSymbol} alt="Nexora" className={`${s.img} object-contain`} />
      <div className="flex flex-col leading-tight">
        <span
          className={`${s.text} font-bold text-[#0B2559] tracking-tight`}
        >
          Nexora
        </span>
        {showTagline && (
          <span className={`${s.tagline} font-semibold tracking-[0.15em] text-[#092C78] uppercase`}>
            AI Powered Job Portal
          </span>
        )}
      </div>
    </div>
  );
}

