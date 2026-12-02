import "./Final.css"

type Props = {
  resultado: string;
  language?: string;
  onJogarNovamente: () => void;
};

export function Final({ resultado, language, onJogarNovamente }: Props) {
  const en = language === "en";
  const texto =
    resultado === "ganhador"
      ? en ? "You won!" : "Você venceu!"
      : en ? "You lost, try again" : "Você perdeu, tente novamente";

  return (
    <div className="final">
      <div className={`final-texto ${resultado}`}>{texto}</div>
      <button className="btn btn-primario" onClick={onJogarNovamente}>
        {en ? "Play again" : "Jogar de novo"}
      </button>
      <small className="dica">{en ? "or press Enter" : "ou aperte Enter"}</small>
    </div>
  );
}
