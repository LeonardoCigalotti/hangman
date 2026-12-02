import { useState, useEffect } from 'react'
import Configuracoes from './components/Configuracoes/Configuracoes';
import Instrucoes from './components/Instrucoes/Instrucoes';
import './App.css'
import Forca from './components/Forca/Forca';
import palavrasJson from "./assets/palavras.json";
import wordJson from "./assets/words.json";
import { Final } from './components/Final/Final';
import Palavra from './components/Palavra/Palavra';
import { Teclado } from './components/Teclado/Teclado';

const OPCOES_VIDAS = [3, 6, 8, 10];

const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

function App() {
  const [tela, setTela] = useState('inicio');
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showInstructionsModal, setShowInstructionsModal] = useState(false);
  const [language, setLanguage] = useState('en');
  const [darkMode, setDarkMode] = useState(false);
  const [erros, setErros] = useState(0);
  const [vidas, setVidas] = useState(6);
  const [dificuldade, setDificuldade] = useState(1);
  const [words, setWords] = useState('');
  const [etapa, setEtapa] = useState('teclado');
  const [letras, setLetras] = useState<string[]>([]);
  const [resultado, setResultado] = useState("enforcado");

  const en = language === 'en';

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const iniciarJogo = (nivel: number) => {
    const lista = (en ? wordJson : palavrasJson) as Record<number, string[]>;
    const palavras = lista[nivel];
    setDificuldade(nivel);
    setWords(palavras[Math.floor(Math.random() * palavras.length)]);
    setErros(0);
    setLetras([]);
    setResultado("enforcado");
    setEtapa("teclado");
    setTela("jogo");
  };

  const verificarLetra = (letra: string) => letras.includes(normalizar(letra));

  const palavraNormalizada = normalizar(words);

  const statusLetra = (letra: string) =>
    !letras.includes(letra) ? undefined : palavraNormalizada.includes(letra) ? 'certa' : 'errada';

  const jogar = (letra: string) => {
    const letraN = normalizar(letra);

    if (etapa !== 'teclado' || letras.includes(letraN)) return;

    const novasLetras = [...letras, letraN];
    setLetras(novasLetras);

    if (!palavraNormalizada.includes(letraN)) {
      const novoErro = erros + 1;
      setErros(novoErro);

      if (novoErro >= vidas) {
        setEtapa("final");
        setResultado("enforcado");
      }
    } else {
      const letrasUnicas = [...new Set(palavraNormalizada.replace(/[^a-z]/g, "").split(""))];

      if (letrasUnicas.every((l) => novasLetras.includes(l))) {
        setEtapa("final");
        setResultado("ganhador");
      }
    }
  };

  useEffect(() => {
    if (tela !== 'jogo') return;

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const letra = normalizar(e.key);
      if (etapa === 'teclado' && /^[a-z]$/.test(letra)) {
        jogar(letra);
      } else if (etapa === 'final' && e.key === 'Enter') {
        iniciarJogo(dificuldade);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const nomesDificuldade = en ? ['Easy', 'Medium', 'Hard'] : ['Fácil', 'Médio', 'Difícil'];

  return (
    <div id="app">
      <button
        onClick={() => setShowConfigModal(true)}
        className="config-button"
        aria-label={en ? 'Settings' : 'Configurações'}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>

      {showConfigModal && (
        <Configuracoes
          currentLanguage={language}
          onLanguageSelected={setLanguage}
          onClose={() => setShowConfigModal(false)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      )}

      {showInstructionsModal && (
        <Instrucoes
          currentLanguage={language}
          onClose={() => setShowInstructionsModal(false)}
        />
      )}

      {tela === 'inicio' && (
        <section className="card tela-inicio">
          <Forca erros={6} vidas={6} resultado="decorativo" />
          <h1>{en ? 'Hangman' : 'Jogo da Forca'}</h1>
          <p className="subtitulo">{en ? 'Guess the word before the drawing is complete' : 'Descubra a palavra antes do desenho completar'}</p>

          <div className="botoes">
            <button className="btn btn-primario" onClick={() => setTela('dificuldade')}>{en ? 'Play' : 'Jogar'}</button>
            <button className="btn btn-secundario" onClick={() => setShowInstructionsModal(true)}>{en ? 'Instructions' : 'Instruções'}</button>
          </div>
        </section>
      )}

      {tela === 'dificuldade' && (
        <section className="card">
          <h2>{en ? 'Difficulty' : 'Dificuldade'}</h2>
          <div className="opcoes">
            {nomesDificuldade.map((nome, i) => (
              <button
                key={nome}
                className={`chip ${dificuldade === i + 1 ? 'ativo' : ''}`}
                onClick={() => setDificuldade(i + 1)}
              >
                {nome}
              </button>
            ))}
          </div>

          <h2>{en ? 'Lives' : 'Vidas'}</h2>
          <div className="opcoes">
            {OPCOES_VIDAS.map((v) => (
              <button
                key={v}
                className={`chip ${vidas === v ? 'ativo' : ''}`}
                onClick={() => setVidas(v)}
              >
                ❤ {v}
              </button>
            ))}
          </div>

          <div className="botoes">
            <button className="btn btn-primario" onClick={() => iniciarJogo(dificuldade)}>{en ? 'Start' : 'Começar'}</button>
            <button className="btn btn-secundario" onClick={() => setTela('inicio')}>{en ? 'Back' : 'Voltar'}</button>
          </div>
        </section>
      )}

      {tela === 'jogo' && (
        <section className="card jogo">
          <div className="hud">
            <span className="tag">{nomesDificuldade[dificuldade - 1]}</span>
            <span className="vidas" aria-label={`${vidas - erros} ${en ? 'lives left' : 'vidas restantes'}`}>
              {Array.from({ length: vidas }, (_, i) => (
                <span key={i} className={i < vidas - erros ? 'coracao' : 'coracao perdido'}>❤</span>
              ))}
            </span>
          </div>

          <Forca erros={erros} vidas={vidas} resultado={etapa === 'final' ? resultado : undefined} />

          <Palavra palavra={words} verificarLetra={verificarLetra} etapa={etapa} />

          {etapa === 'teclado' && (
            <Teclado statusLetra={statusLetra} jogar={jogar} />
          )}

          {etapa === 'final' && (
            <Final
              resultado={resultado}
              language={language}
              onJogarNovamente={() => iniciarJogo(dificuldade)}
            />
          )}

          <button className="btn btn-secundario" onClick={() => setTela('inicio')}>
            {en ? 'Back' : 'Voltar'}
          </button>
        </section>
      )}
    </div>
  )
}

export default App
