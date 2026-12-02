import "./Instrucoes.css"

type InstrucoesProps = {
  currentLanguage: string;
  onClose: () => void;
};

export default function Instrucoes({
  currentLanguage,
  onClose,
}: InstrucoesProps) {

  const descricao = {
    en: (
      <>
        <p><b>1. Choose difficulty and lives</b></p>
        <p>Easy has short words, Hard has long ones. Pick how many lives (mistakes) you get: 3, 6, 8 or 10.</p>

        <p><b>2. Observe the hidden word</b></p>
        <p>The word is shown with hidden letters (e.g. _ _ _ _ _).</p>

        <p><b>3. Guess letters</b></p>
        <p>Click the on-screen keyboard or type on your computer's keyboard. Accents don't matter: typing "a" also reveals "á" and "ã".</p>

        <p><b>4. Hits and mistakes</b></p>
        <p>Correct letters turn green and appear in every position. Wrong letters turn red, cost one life and add a part to the hangman.</p>

        <p><b>5. Win or lose</b></p>
        <p>✅ Win: reveal every letter before your lives run out.<br/>
        ❌ Lose: you run out of lives. Press Enter or "Play again" for a new word.</p>
      </>
    ),

    pt: (
      <>
        <p><b>1. Escolha dificuldade e vidas</b></p>
        <p>Fácil tem palavras curtas, Difícil tem palavras longas. Escolha quantas vidas (erros) você terá: 3, 6, 8 ou 10.</p>

        <p><b>2. Observe a palavra oculta</b></p>
        <p>A palavra aparece com as letras escondidas (ex: _ _ _ _ _).</p>

        <p><b>3. Chute letras</b></p>
        <p>Clique no teclado da tela ou digite no teclado do computador. Acentos não importam: digitar "a" também revela "á" e "ã".</p>

        <p><b>4. Acertos e erros</b></p>
        <p>Letras certas ficam verdes e aparecem em todas as posições. Letras erradas ficam vermelhas, custam uma vida e desenham uma parte do boneco.</p>

        <p><b>5. Vitória ou derrota</b></p>
        <p>✅ Vitória: descubra todas as letras antes das vidas acabarem.<br/>
        ❌ Derrota: suas vidas acabam. Aperte Enter ou "Jogar de novo" para outra palavra.</p>
      </>
    )
  };

  return (
    <div className="modal-inst">
      <div className="modal-content">
        <h2>{currentLanguage === 'en' ? 'Instructions' : 'Instruções'}</h2>

        <div className="modal-infos">
          {descricao[currentLanguage as 'en' | 'pt']}
        </div>

        <div className="modal-actions">
          <button className="btn btn-primario" onClick={onClose}>{currentLanguage === 'en' ? 'Close' : 'Fechar'}</button>
        </div>
      </div>
    </div>
  );
}
