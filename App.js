import { useState, useEffect } from 'react';
import { initDatabase } from './database';
import { LoadingScreen, HomeScreen, GameScreen } from './screens';

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Inicializa o banco de dados
  useEffect(() => {
    const init = async () => {
      try {
        await initDatabase();
        setDbReady(true);
      } catch (error) {
        console.error('Erro ao inicializar banco de dados:', error);
      }
    };

    init();
  }, []);

  // Tela de carregamento
  if (!dbReady) {
    return <LoadingScreen />;
  }

  // Tela do jogo
  if (gameStarted) {
    return <GameScreen onEndGame={() => setGameStarted(false)} />;
  }

  // Tela inicial
  return <HomeScreen onStartGame={() => setGameStarted(true)} />;
}
