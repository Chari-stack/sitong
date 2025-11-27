
import React, { useState, useEffect, useCallback } from 'react';
import { GameStage, GameState, Choice } from './types';
import { STAGE_CONFIGS, BASE_CHARACTER_DESC } from './constants';
import { CharacterDisplay } from './components/CharacterDisplay';
import { StageControls } from './components/StageControls';
import { generateGameImage, generateGameNarrative } from './services/geminiService';
import { Sparkles, AlertCircle } from 'lucide-react';

const INITIAL_STATE: GameState = {
  stage: GameStage.Intro,
  language: 'zh',
  stats: { mood: 100, energy: 100 },
  history: [],
  dressSelection: {},
  currentImageUrl: null,
  narrative: "准备好了吗？让我们开始吧！",
  isLoading: false,
  error: null,
  reaction: null
};

function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);

  // Initialize the intro image on mount
  useEffect(() => {
    const initGame = async () => {
      if (gameState.stage === GameStage.Intro && !gameState.currentImageUrl && !gameState.isLoading) {
         setGameState(prev => ({ ...prev, isLoading: true }));
         try {
           const imageUrl = await generateGameImage(BASE_CHARACTER_DESC);
           setGameState(prev => ({
             ...prev,
             currentImageUrl: imageUrl,
             isLoading: false
           }));
         } catch (e) {
            setGameState(prev => ({
              ...prev,
              isLoading: false,
              error: "初始化失败，请检查 API Key 或网络。"
            }));
         }
      }
    };
    initGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  const handleChoice = useCallback(async (choice: Choice) => {
    if (gameState.stage === GameStage.Finished) {
       // Reset Game
       setGameState({
          ...INITIAL_STATE,
          isLoading: true
       });
       // Re-fetch initial image
       try {
           const imageUrl = await generateGameImage(BASE_CHARACTER_DESC);
           setGameState(prev => ({
             ...prev,
             currentImageUrl: imageUrl,
             isLoading: false
           }));
       } catch (e) {
          setGameState(prev => ({ ...prev, isLoading: false, error: "重启失败" }));
       }
       return;
    }

    // Move to next logical stage
    // If we are at Intro (0), clicking Start moves us to Dress (1) BUT we want to keep the same image roughly, 
    // actually, let's just transition to Dress UI.
    // However, the prompt implies "Level 1 is CHOOSING clothes". 
    // So if we are at Intro, we just move to Dress stage to SHOW the options. 
    // We don't generate a new image for just entering the stage, we generate AFTER selection.
    
    if (gameState.stage === GameStage.Intro) {
        setGameState(prev => ({
            ...prev,
            stage: GameStage.Dress,
            narrative: STAGE_CONFIGS[GameStage.Dress].description
        }));
        return;
    }

    // For actual gameplay choices (Dress -> Eat -> Play -> Sleep)
    setGameState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // 1. Construct new prompt history
      // We keep the base, and append the cumulative specific details.
      // Actually, for image gen, accumulating EVERYTHING can get messy ("wearing pajamas, holding pizza, in space"). 
      // It's fun though. Let's try to accumulate.
      const newHistory = [...gameState.history, choice.promptSuffix];
      
      // Construct prompt: Base + all history items joined
      // Note: For "Sleep", the prompt suffix usually overrides the background/action fully.
      const fullPrompt = BASE_CHARACTER_DESC + " " + newHistory.join(" ");

      // 2. Parallel API calls: Image + Narrative
      const [imageUrl, narrativeText] = await Promise.all([
        generateGameImage(fullPrompt),
        generateGameNarrative(gameState.narrative, choice.narrativePrompt)
      ]);

      // 3. Determine next stage
      let nextStage = gameState.stage + 1;
      if (nextStage > GameStage.Finished) {
          nextStage = GameStage.Finished;
      }

      setGameState(prev => ({
        ...prev,
        stage: nextStage,
        history: newHistory,
        currentImageUrl: imageUrl,
        narrative: narrativeText,
        isLoading: false
      }));

    } catch (err) {
      console.error(err);
      setGameState(prev => ({
        ...prev,
        isLoading: false,
        error: "哎呀，生成失败了，请重试！"
      }));
    }

  }, [gameState.stage, gameState.history, gameState.narrative]);

  const currentConfig = STAGE_CONFIGS[gameState.stage];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 py-8 px-4 flex flex-col items-center">
      
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-2 flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 text-secondary animate-pulse" />
          {gameState.stage === GameStage.Finished ? "养成成功！" : "萌宠成长日记"}
          <Sparkles className="w-8 h-8 text-secondary animate-pulse" />
        </h1>
        <p className="text-gray-500 font-medium">{currentConfig?.title}</p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl flex flex-col items-center">
        
        {/* Error Message */}
        {gameState.error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {gameState.error}
          </div>
        )}

        {/* Character View */}
        <CharacterDisplay 
          imageUrl={gameState.currentImageUrl} 
          isLoading={gameState.isLoading}
          narrative={gameState.narrative}
        />

        {/* Game Controls */}
        <div className="w-full flex justify-center pb-12">
           {gameState.stage !== GameStage.Finished && (
               <StageControls 
                  choices={currentConfig.choices} 
                  onSelect={handleChoice} 
                  disabled={gameState.isLoading}
               />
           )}
           
           {gameState.stage === GameStage.Finished && (
               <div className="mt-8">
                   <button 
                     onClick={() => handleChoice({id: 'restart'} as Choice)}
                     className="bg-primary hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all text-xl"
                   >
                     再养一只
                   </button>
               </div>
           )}
        </div>

        {/* Progress Dots */}
        <div className="flex gap-2 mb-4">
            {[GameStage.Intro, GameStage.Dress, GameStage.Eat, GameStage.Play, GameStage.Sleep].map((s) => (
                <div 
                    key={s} 
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                        gameState.stage === s ? 'bg-primary scale-125' : 
                        gameState.stage > s ? 'bg-secondary' : 'bg-gray-300'
                    }`}
                />
            ))}
        </div>
        
      </main>

      <footer className="mt-auto text-center text-gray-400 text-sm">
        Powered by Google Gemini 2.5 Flash & Flash Image
      </footer>
    </div>
  );
}

export default App;