import "./Forca.css"

type ForcaProps = {
  erros: number;
  vidas: number;
  resultado?: string;
}

const PARTES = 6;

const MADEIRA = [
  [50, 200, 50, 18],
  [44, 20, 136, 20],
  [50, 58, 88, 20],
];

export default function Forca({ erros, vidas, resultado }: ForcaProps) {
  const partes = Math.min(PARTES, Math.ceil((erros * PARTES) / vidas));
  const perdeu = resultado === "enforcado";
  const ganhou = resultado === "ganhador";

  return (
    <div className={`forca ${perdeu ? "balanca" : ""}`}>
      <svg viewBox="0 0 200 225" role="img" aria-label={`${erros}/${vidas}`}>
        <path className="grama" d="M8 214 Q100 186 192 214 Z" />

        <g className="estrutura">
          {MADEIRA.map(([x1, y1, x2, y2]) => (
            <g key={`${x1}${y1}`}>
              <line className="contorno" x1={x1} y1={y1} x2={x2} y2={y2} />
              <line className="tabua" x1={x1} y1={y1} x2={x2} y2={y2} />
            </g>
          ))}
          <line className="corda" x1="130" y1="20" x2="130" y2="45" />
        </g>

        <g className={`boneco ${ganhou ? "feliz" : ""} ${perdeu ? "morto" : ""}`}>
          {partes >= 2 && <line className="parte" pathLength={1} x1="130" y1="85" x2="130" y2="140" />}
          {partes >= 3 && <line className="parte" pathLength={1} x1="130" y1="98" x2="104" y2="124" />}
          {partes >= 4 && <line className="parte" pathLength={1} x1="130" y1="98" x2="156" y2="124" />}
          {partes >= 5 && <line className="parte" pathLength={1} x1="130" y1="140" x2="110" y2="182" />}
          {partes >= 6 && <line className="parte" pathLength={1} x1="130" y1="140" x2="150" y2="182" />}
          {partes >= 1 && (
            <>
              <circle className="parte cabeca" pathLength={1} cx="130" cy="65" r="20" />
              {perdeu ? (
                <g className="rosto">
                  <path d="M120 58 l6 6 M126 58 l-6 6 M134 58 l6 6 M140 58 l-6 6" />
                  <path d="M122 76 q8 -6 16 0" />
                </g>
              ) : (
                <g className="rosto">
                  <circle cx="123" cy="61" r="2.5" className="olho" />
                  <circle cx="137" cy="61" r="2.5" className="olho" />
                  {ganhou
                    ? <path d="M121 69 q9 10 18 0" />
                    : <path d="M123 73 q7 3 14 0" />}
                </g>
              )}
            </>
          )}
        </g>
      </svg>
    </div>
  )
}
