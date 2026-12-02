import "./Teclado.css"

type Props = {
  statusLetra: (letra: string) => 'certa' | 'errada' | undefined;
  jogar: (letra: string) => void;
};

const LINHAS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

export function Teclado({ statusLetra, jogar }: Props) {
  return (
    <div className="teclado">
      {LINHAS.map((linha) => (
        <div key={linha} className="teclado-linha">
          {linha.split("").map((letra) => {
            const status = statusLetra(letra);
            return (
              <button
                key={letra}
                className={`tecla ${status ?? ''}`}
                disabled={!!status}
                onClick={() => jogar(letra)}
              >
                {letra}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
