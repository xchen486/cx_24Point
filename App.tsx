
import React, { useState, useEffect, useCallback } from 'react';
import { GameCard, GameLevel, Operator, GameState } from './types';
import { LEVELS, TARGET_VALUE } from './constants';
import CardUI from './components/CardUI';
import OperatorSelector from './components/OperatorSelector';
import { solveInteger24 } from './services/solver';

const STAGES_PER_LEVEL = 5;

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: GameLevel.LEVEL_1,
    currentStage: 1,
    totalStages: STAGES_PER_LEVEL,
    cards: [],
    history: [],
    isWon: false,
    target: TARGET_VALUE
  });

  const [selectedCardIdxs, setSelectedCardIdxs] = useState<number[]>([]);
  const [showOpSelector, setShowOpSelector] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const initGame = useCallback((levelId: GameLevel, stage: number) => {
    const level = LEVELS.find(l => l.id === levelId);
    if (!level) return;
    
    // Pick a random problem, but we could also shuffle them for true variety
    const problemPool = [...level.problems];
    const randomProblem = problemPool[Math.floor(Math.random() * problemPool.length)];
    
    // Randomize the order of numbers in the problem for better "random feel"
    const shuffledProblem = [...randomProblem].sort(() => Math.random() - 0.5);
    
    const initialCards: GameCard[] = shuffledProblem.map((val, i) => ({
      id: `initial-${i}-${Date.now()}-${Math.random()}`,
      value: val,
      originalIds: [`initial-${i}`]
    }));

    setGameState(prev => ({
      ...prev,
      currentLevel: levelId,
      currentStage: stage,
      cards: initialCards,
      history: [initialCards],
      isWon: false,
    }));
    setSelectedCardIdxs([]);
    setShowOpSelector(false);
    setHint(null);
    setMessage(null);
  }, []);

  useEffect(() => {
    initGame(GameLevel.LEVEL_1, 1);
  }, [initGame]);

  const handleNextStage = () => {
    if (gameState.currentStage < STAGES_PER_LEVEL) {
      initGame(gameState.currentLevel, gameState.currentStage + 1);
    } else {
      const currentRank = LEVELS.find(l => l.id === gameState.currentLevel)?.rank || 1;
      const nextLevel = LEVELS.find(l => l.rank === currentRank + 1);
      if (nextLevel) {
        initGame(nextLevel.id, 1);
      } else {
        setMessage("🎉 恭喜！你已通关所有级别！");
        setTimeout(() => initGame(GameLevel.LEVEL_1, 1), 3000);
      }
    }
  };

  const handleCardClick = (idx: number) => {
    if (gameState.isWon) return;

    if (selectedCardIdxs.includes(idx)) {
      setSelectedCardIdxs(prev => prev.filter(i => i !== idx));
    } else {
      if (selectedCardIdxs.length === 0) {
        setSelectedCardIdxs([idx]);
      } else if (selectedCardIdxs.length === 1) {
        setSelectedCardIdxs(prev => [...prev, idx]);
        setShowOpSelector(true);
      }
    }
  };

  const applyOperation = (op: Operator) => {
    if (selectedCardIdxs.length !== 2) return;

    const [idx1, idx2] = selectedCardIdxs;
    const card1 = gameState.cards[idx1];
    const card2 = gameState.cards[idx2];

    let resultValue = 0;
    switch (op) {
      case '+': resultValue = card1.value + card2.value; break;
      case '-': resultValue = Math.abs(card1.value - card2.value); break;
      case '*': resultValue = card1.value * card2.value; break;
      case '/': 
        const [max, min] = card1.value >= card2.value ? [card1, card2] : [card2, card1];
        if (min.value !== 0 && max.value % min.value === 0) {
          resultValue = max.value / min.value;
        } else {
          setMessage("哎呀，除不尽哦！我们需要整数。");
          setTimeout(() => setMessage(null), 2000);
          setSelectedCardIdxs([]);
          setShowOpSelector(false);
          return;
        }
        break;
    }

    const newCard: GameCard = {
      id: `res-${Date.now()}-${Math.random()}`,
      value: resultValue,
      label: `运算结果`,
      originalIds: [...card1.originalIds, ...card2.originalIds]
    };

    const newCards = gameState.cards.filter((_, i) => !selectedCardIdxs.includes(i));
    newCards.push(newCard);

    const isWon = newCards.length === 1 && newCards[0].value === gameState.target;

    setGameState(prev => ({
      ...prev,
      cards: newCards,
      history: [...prev.history, newCards],
      isWon
    }));

    setSelectedCardIdxs([]);
    setShowOpSelector(false);
  };

  const undo = () => {
    if (gameState.history.length <= 1 || gameState.isWon) return;
    const prevHistory = gameState.history.slice(0, -1);
    const prevCards = prevHistory[prevHistory.length - 1];
    setGameState(prev => ({
      ...prev,
      cards: prevCards,
      history: prevHistory
    }));
    setSelectedCardIdxs([]);
    setShowOpSelector(false);
  };

  const showHint = () => {
    const solution = solveInteger24(gameState.cards.map(c => c.value));
    if (solution) {
      setHint(`试试看这个思路：${solution}`);
    } else {
      setHint("这道题有点复杂，或者你目前的卡片无解。点击重置试试？");
    }
  };

  const currentLevelInfo = LEVELS.find(l => l.id === gameState.currentLevel)!;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none overflow-hidden">
      {/* App Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">24</div>
          <div className="hidden xs:block">
            <h1 className="text-sm font-bold text-slate-800 leading-none">整数闯关</h1>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Level {currentLevelInfo.rank}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           <div className="flex flex-col items-center">
              <div className="flex gap-0.5">
                {Array.from({ length: STAGES_PER_LEVEL }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1.5 w-4 rounded-full transition-all duration-300 ${i < gameState.currentStage - 1 ? 'bg-green-500' : i === gameState.currentStage - 1 ? 'bg-indigo-500' : 'bg-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase">PROGRESS {gameState.currentStage}/{STAGES_PER_LEVEL}</span>
           </div>
        </div>

        <button 
          onClick={() => initGame(gameState.currentLevel, 1)}
          className="p-2 text-slate-400 hover:text-indigo-600"
        >
          <span className="text-lg">⚙️</span>
        </button>
      </header>

      {/* Main UI */}
      <main className="flex-grow flex flex-col items-center justify-start p-4 pt-6 md:justify-center overflow-y-auto">
        
        {/* Banner */}
        <div className="text-center mb-6">
          <h2 className={`inline-block px-4 py-1 rounded-full text-white text-xs font-bold mb-2 ${currentLevelInfo.color}`}>
            {currentLevelInfo.title}
          </h2>
          <p className="text-slate-500 text-sm px-4">
            {currentLevelInfo.description}
          </p>
        </div>

        {/* Board */}
        <div className="relative w-full max-w-lg p-1 bg-white rounded-[2.5rem] shadow-xl border-4 border-slate-100 mb-6">
          <div className="bg-slate-50/50 rounded-[2rem] p-6 py-10 min-h-[320px] flex flex-wrap justify-center items-center gap-4 relative">
            {gameState.cards.map((card, idx) => (
              <div key={card.id} className="relative z-10">
                <CardUI
                  value={card.value}
                  isSelected={selectedCardIdxs.includes(idx)}
                  onClick={() => handleCardClick(idx)}
                />
              </div>
            ))}

            {/* Winning Overlay */}
            {gameState.isWon && (
              <div className="absolute inset-0 z-30 bg-white/95 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300 rounded-[2rem]">
                <div className="text-6xl mb-4 animate-bounce">🏆</div>
                <h3 className="text-3xl font-black text-slate-800">精彩绝伦!</h3>
                <p className="text-slate-500 mb-8 font-medium">完成了本阶段挑战</p>
                <button
                  onClick={handleNextStage}
                  className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 active:scale-95 transition-transform"
                >
                  继续下一题
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Feedback Area */}
        <div className="h-14 flex items-center justify-center w-full px-4 mb-4">
          {message && (
            <div className="bg-rose-50 text-rose-600 px-6 py-2.5 rounded-xl border border-rose-100 font-bold text-sm shadow-sm animate-shake">
              {message}
            </div>
          )}
          {hint && !message && (
            <div className="bg-amber-50 text-amber-700 px-6 py-2.5 rounded-xl border border-amber-100 font-bold text-sm shadow-sm text-center">
              💡 {hint}
            </div>
          )}
        </div>

        {/* Bottom Controls */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-sm px-4 pb-4">
          <button
            onClick={undo}
            disabled={gameState.history.length <= 1 || gameState.isWon}
            className="flex flex-col items-center gap-1 p-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 active:bg-slate-100 disabled:opacity-20 transition-all"
          >
            <span className="text-xl">↩️</span>
            <span className="text-[10px]">撤回</span>
          </button>
          
          <button
            onClick={() => initGame(gameState.currentLevel, gameState.currentStage)}
            disabled={gameState.isWon}
            className="flex flex-col items-center gap-1 p-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 active:bg-slate-100 disabled:opacity-20 transition-all"
          >
            <span className="text-xl">🔄</span>
            <span className="text-[10px]">重置</span>
          </button>

          <button
            onClick={showHint}
            disabled={gameState.isWon || !!hint}
            className="flex flex-col items-center gap-1 p-3 bg-amber-400 text-amber-900 rounded-2xl font-bold shadow-lg shadow-amber-100 active:scale-95 disabled:opacity-30 transition-all"
          >
            <span className="text-xl">💡</span>
            <span className="text-[10px]">提示</span>
          </button>
        </div>
      </main>

      {/* Operator Modal */}
      {showOpSelector && (
        <OperatorSelector
          valA={gameState.cards[selectedCardIdxs[0]].value}
          valB={gameState.cards[selectedCardIdxs[1]].value}
          onSelect={applyOperation}
          onCancel={() => {
            setShowOpSelector(false);
            setSelectedCardIdxs([]);
          }}
        />
      )}
    </div>
  );
};

export default App;
