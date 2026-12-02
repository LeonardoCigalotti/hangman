import "./Palavra.css"

type PalavraProps = {
  palavra: string,
  etapa: string,
  verificarLetra: (letra: string) => boolean;
}

export default function Palavra({ palavra, etapa, verificarLetra }: PalavraProps) {
  return (
    <div className="palavra">
      <div className="palavra-letras">
        {palavra.split("").map((letra, i) => {
          if (letra === " " || letra === "-") {
            return <div key={i} className="palavra-letra">-</div>;
          }
          const acertou = verificarLetra(letra);
          const classe = acertou ? "revelada" : etapa === "final" ? "faltou" : "";
          return (
            <div key={i} className={`palavra-letra ${classe}`}>
              {acertou || etapa === "final" ? letra : ""}
            </div>
          );
        })}
      </div>
    </div>
  )
}
