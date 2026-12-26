import Image from "next/image";
import type { Project } from "@/lib/data/projects";

// Drawn stand-ins for projects with no public screen to capture. Each one
// shows what the project does; none of them pretends to be a real screenshot.
const line = "stroke-muted/45";
const accent = "stroke-accent";
const label = "fill-muted font-mono text-[11px]";
const move = "transition-transform duration-500 motion-reduce:transition-none";

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <g className={`${move} group-hover:-translate-y-2`}>
      <rect x="140" y="24" width="120" height="240" rx="18" className={`fill-background ${line}`} />
      <rect x="182" y="34" width="36" height="5" rx="2.5" className="fill-border" />
      {children}
    </g>
  );
}

const art: Record<string, React.ReactNode> = {
  "self-healing-cicd": (
    <>
      <path d="M70 125H330" className="stroke-positive" />
      {[70, 157, 243, 330].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="125" r="24" className="fill-background stroke-positive" />
          {i === 2 ? (
            <>
              <path d="M235 117l16 16m0-16l-16 16" className="stroke-red-400 transition-opacity duration-500 group-hover:opacity-0" strokeWidth="2" />
              <path d="M234 125l6 6 12-12" className="stroke-positive opacity-0 transition-opacity duration-500 group-hover:opacity-100" strokeWidth="2" />
            </>
          ) : (
            <path d={`M${x - 9} 125l6 6 12-12`} className="stroke-positive" strokeWidth="2" />
          )}
          <text x={x} y="172" textAnchor="middle" className={label}>
            {["commit", "build", "test", "deploy"][i]}
          </text>
        </g>
      ))}
    </>
  ),
  data2csv: (
    <>
      {[70, 100, 130, 160].map((y, i) => (
        <g key={y}>
          <rect x="50" y={y} width="150" height="24" rx="3" className={`${i === 0 ? "fill-surface-high" : "fill-background"} ${line}`} />
          <path d={`M100 ${y}v24M150 ${y}v24`} className={line} />
        </g>
      ))}
      <path d="M214 127h40m-7-6l7 6-7 6" className={accent} strokeWidth="1.5" />
      {["CSV", "XLSX", "JSON"].map((t, i) => (
        <g key={t} className={`${move} group-hover:translate-x-2`} style={{ transitionDelay: `${i * 60}ms` }}>
          <rect x="270" y={66 + i * 44} width="78" height="32" rx="6" className={`fill-accent/10 ${accent}`} />
          <text x="309" y={86 + i * 44} textAnchor="middle" className="fill-accent font-mono text-[12px]">{t}</text>
        </g>
      ))}
    </>
  ),
  "ai-chatbot": (
    <>
      <rect x="170" y="48" width="160" height="42" rx="14" className="fill-accent/15 stroke-accent" />
      <path d="M190 69h96" className={accent} strokeWidth="4" strokeLinecap="round" />
      <g className={`${move} group-hover:translate-x-2`}>
        <rect x="70" y="108" width="200" height="82" rx="14" className={`fill-background ${line}`} />
        <path d="M92 132h150M92 150h120M92 168h70" className={line} strokeWidth="4" strokeLinecap="round" />
      </g>
      {[82, 96, 110].map((x) => (
        <circle key={x} cx={x} cy="212" r="3.5" className="fill-accent stroke-none" />
      ))}
    </>
  ),
  "dct-image-compression": (
    <>
      {Array.from({ length: 64 }, (_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        // Low frequencies carry the energy, so cells fade away from the corner.
        const strength = Math.max(0.04, 1 - (col + row) / 7);
        return (
          <rect
            key={i}
            x={112 + col * 22}
            y={38 + row * 22}
            width="20"
            height="20"
            rx="2"
            className="fill-accent stroke-none"
            opacity={Number(strength.toFixed(2))}
          />
        );
      })}
    </>
  ),
  "cameroon-digital-trust-network": (
    <>
      {["policy", "intelligence", "correlation", "verification", "reasoning"].map((t, i) => (
        <g key={t} className={`${move} group-hover:-translate-y-1`} style={{ transitionDelay: `${i * 50}ms` }}>
          <path
            d={`M155 ${36 + i * 30}l110 32-110 32-110-32z`}
            className={`fill-surface ${i === 3 ? accent : line}`}
          />
          <text x="280" y={72 + i * 30} className={i === 3 ? "fill-accent font-mono text-[11px]" : label}>{t}</text>
        </g>
      )).reverse()}
    </>
  ),
  "z-learn": (
    <>
      <path d="M60 190C120 190 110 130 170 130S230 70 340 62" className={line} strokeWidth="2" />
      <path d="M170 130C230 130 240 180 330 176" className={line} strokeWidth="2" strokeDasharray="5 6" />
      <path
        d="M60 190C120 190 110 130 170 130S230 70 340 62"
        pathLength="1"
        strokeDasharray="1"
        className={`${accent} transition-[stroke-dashoffset] duration-1000 [stroke-dashoffset:0.45] group-hover:[stroke-dashoffset:0]`}
        strokeWidth="2"
      />
      {[[60, 190], [170, 130], [340, 62]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="10" className={`fill-background ${accent}`} strokeWidth="2" />
      ))}
      <circle cx="330" cy="176" r="8" className={`fill-background ${line}`} strokeWidth="2" />
    </>
  ),
  yamo: (
    <Phone>
      <path d="M152 80h96M152 120h96M152 160h96M176 52v140M212 52v140" className={line} />
      <path d="M164 176V120h48V74" className={accent} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="164" cy="176" r="6" className="fill-gold stroke-none" />
      <circle cx="212" cy="74" r="6" className="fill-accent stroke-none" />
      <rect x="152" y="204" width="96" height="44" rx="8" className="fill-surface-high stroke-none" />
      <path d="M164 220h44M164 234h66" className={line} strokeWidth="4" strokeLinecap="round" />
    </Phone>
  ),
  landlordnde24: (
    <Phone>
      <path d="M168 104l32-26 32 26v34h-64z" className={`fill-accent/10 ${accent}`} strokeWidth="2" strokeLinejoin="round" />
      <path d="M192 138v-18h16v18" className={accent} strokeWidth="2" />
      {[160, 190, 220].map((y, i) => (
        <g key={y}>
          <rect x="152" y={y} width="96" height="24" rx="6" className="fill-surface-high stroke-none" />
          <path d={`M162 ${y + 12}h40`} className={line} strokeWidth="4" strokeLinecap="round" />
          <circle cx="236" cy={y + 12} r="4" className={`${i < 2 ? "fill-positive" : "fill-gold"} stroke-none`} />
        </g>
      ))}
    </Phone>
  ),
};

/** Fills its parent: the real product screen where one exists, a drawing otherwise. */
export function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  if (project.screenshot) {
    return (
      <Image
        src={project.screenshot}
        alt={`${project.name} screenshot`}
        fill
        sizes={sizes}
        className="object-cover object-right-top transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 400 250"
      fill="none"
      role="img"
      aria-label={`Illustration for ${project.name}`}
      className="absolute inset-0 h-full w-full"
    >
      {art[project.slug]}
    </svg>
  );
}
