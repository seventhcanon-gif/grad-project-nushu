import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MATCHING_GAME_STAGES,
  GAME_CONCLUSION_PARAGRAPHS,
  WordOption
} from '../data/gameScript';

// Typewriter hook with skip-to-end support
const useTypewriter = (text: string, speed: number = 40) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsDone(false);
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setIsDone(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  const skip = useCallback(() => {
    setDisplayedText(text);
    setIsDone(true);
  }, [text]);

  return { displayedText, isDone, skip };
};

export default function PictureBook() {
  const [currentStageIndex, setCurrentStageIndex] = useState(-1); // -1 = start, length = end
  const [selectedOption, setSelectedOption] = useState<WordOption | null>(null);
  const [showQuestion, setShowQuestion] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState<Array<{
    stageTitle: string;
    char: string;
    feedback: string;
  }>>([]);
  const [activeReviewAnswer, setActiveReviewAnswer] = useState<{
    stageTitle: string;
    char: string;
    feedback: string;
  } | null>(null);

  const rightPaneRef = useRef<HTMLDivElement | null>(null);
  const totalStages = MATCHING_GAME_STAGES.length;

  const handleTypingComplete = useCallback(() => {
    setShowQuestion(true);
  }, []);

  const startGame = () => {
    setCurrentStageIndex(0);
    setSelectedOption(null);
    setShowQuestion(false);
    setShakeKey(0);
    setIncorrectAnswers([]);
    setActiveReviewAnswer(null);
  };

  const handleOptionClick = (option: WordOption) => {
    const stage = MATCHING_GAME_STAGES[currentStageIndex];
    setSelectedOption(option);
    if (!option.isCorrect) {
      setShakeKey(prev => prev + 1);

      setIncorrectAnswers(prev => {
        const alreadyExists = prev.some(
          item => item.char === option.char && item.stageTitle === stage.title
        );
        if (alreadyExists) return prev;
        return [
          ...prev,
          {
            stageTitle: stage.title,
            char: option.char,
            feedback: option.feedback
          }
        ];
      });
    }
  };

  const nextStage = () => {
    if (currentStageIndex < totalStages - 1) {
      setCurrentStageIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowQuestion(false);
      setShakeKey(0);
      setActiveReviewAnswer(null);
      rightPaneRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentStageIndex(totalStages);
    }
  };

  // Start Screen
  if (currentStageIndex === -1) {
    return (
      <div className="flex flex-col min-h-[calc(100vh-73px)] w-full bg-[#1A1A1A] relative items-center justify-center text-center p-8 overflow-y-auto">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(200,160,120,0.08),transparent_50%)] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 max-w-2xl"
        >
          <div className="text-sm font-sans tracking-[0.5em] text-white/50 mb-4 uppercase">
            TRPG 角色扮演 · 共 {totalStages} 幕完整故事
          </div>
          <h1 className="text-5xl md:text-6xl font-serif text-white tracking-[0.3em] mb-8">
            文字配對
          </h1>
          <p className="text-white/70 font-serif tracking-widest leading-loose mb-12 text-justify">
            這是一場結合「文字學習」與「情境演繹」的六幕互動體驗。妳將依序走過未出嫁、出嫁、深院、底層覺醒、破界反抗到暮年傳承的生命視角，透過閱讀她們的處境，選出最符合該情境的「女」字旁漢字。
            <br />
            <br />
            在錯誤與修正中，逐步解開語言符號背後的文化枷鎖，見證女性以女書重塑自我命運的完整旅程。
          </p>
          <button
            onClick={startGame}
            className="px-12 py-4 border border-white/50 text-white hover:bg-white hover:text-black transition-all font-serif tracking-[0.3em] text-lg cursor-pointer"
          >
            進入視角
          </button>
        </motion.div>
      </div>
    );
  }

  // End Screen
  if (currentStageIndex === totalStages) {
    return (
      <div className="flex flex-col min-h-[calc(100vh-73px)] w-full bg-[#F4EFEA] relative items-center justify-center px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl w-full z-10 flex flex-col items-center"
        >
          <div className="text-xs font-sans tracking-[0.4em] text-ink/50 mb-3 uppercase">
            六幕旅途終章 · 從規訓走向傳承
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-cinnabar mb-10 tracking-widest text-center">
            語義的重塑
          </h2>

          <div className="w-full space-y-5 text-base md:text-lg font-serif text-ink leading-loose tracking-wider mb-12 border-t border-b border-ink/15 py-8 text-justify">
            {GAME_CONCLUSION_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* 6-Act Journey Recap */}
          <div className="w-full mb-12">
            <div className="text-center text-xs font-sans tracking-[0.3em] text-ink/50 uppercase mb-6">
              六字蛻變軌跡
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MATCHING_GAME_STAGES.map(stage => {
                const correctOpt = stage.options.find(o => o.isCorrect);
                return (
                  <div
                    key={stage.id}
                    className="bg-white/75 border border-ink/10 p-5 rounded-sm shadow-sm flex flex-col gap-2 text-left"
                  >
                    <div className="flex items-center justify-between border-b border-ink/10 pb-2">
                      <span className="text-[11px] font-sans tracking-widest text-ink/50">
                        {stage.title}
                      </span>
                      <span className="text-2xl font-serif font-bold text-cinnabar">
                        {correctOpt?.char}
                      </span>
                    </div>
                    <div className="text-xs font-sans text-ink/50 tracking-wider">
                      視角：{stage.perspective}
                    </div>
                    <p className="text-xs font-serif text-ink/85 leading-relaxed tracking-wide">
                      {stage.successSemantic}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={startGame}
              className="px-8 py-3 bg-ink text-white hover:bg-cinnabar focus:outline-none transition-colors font-sans tracking-widest text-sm cursor-pointer"
            >
              重新體驗
            </button>
            <Link
              to="/archive"
              className="px-8 py-3 border border-ink/30 text-ink hover:border-cinnabar hover:text-cinnabar transition-colors font-sans tracking-widest text-sm"
            >
              前往圖錄考據
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const currentStage = MATCHING_GAME_STAGES[currentStageIndex];

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-73px)] md:h-[calc(100vh-73px)] w-full md:overflow-hidden bg-[#1E1E1E] relative">
      <div
        className={`absolute inset-0 opacity-30 bg-gradient-to-br ${currentStage.colorClass} transition-all duration-1000 pointer-events-none`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.05),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(200,160,120,0.06),transparent_45%)] pointer-events-none" />

      {/* Left: Narrative Area */}
      <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between relative z-10 border-b md:border-b-0 md:border-r border-white/10 md:overflow-y-auto">
        <div>
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-[11px] font-sans tracking-[0.25em] text-white/50 mb-2.5 uppercase">
              <span>敘事進度</span>
              <span>
                第 {currentStageIndex + 1} / {totalStages} 幕
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {MATCHING_GAME_STAGES.map((stage, idx) => (
                <div
                  key={stage.id}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    idx < currentStageIndex
                      ? 'bg-[#C8A078]'
                      : idx === currentStageIndex
                      ? 'bg-cinnabar'
                      : 'bg-white/15'
                  }`}
                />
              ))}
            </div>
          </div>

          <motion.div
            key={`header-${currentStage.id}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-10"
          >
            <div className="text-cinnabar font-serif tracking-[0.3em] text-sm mb-2">
              {currentStage.title}
            </div>
            <div className="text-2xl sm:text-3xl font-serif text-white tracking-widest">
              視角：{currentStage.perspective}
            </div>
          </motion.div>

          <div className="min-h-[180px]">
            <TypewriterText
              key={currentStage.id}
              text={currentStage.scenario}
              onComplete={handleTypingComplete}
            />

            <AnimatePresence>
              {showQuestion && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.6 }}
                  className="mt-8 text-lg sm:text-xl font-serif text-white/90 italic tracking-widest leading-loose"
                >
                  {currentStage.question}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Left: Review incorrect answers */}
        <div className="mt-10 pt-6 border-t border-white/10 w-full">
          <div className="text-xs font-sans tracking-[0.2em] text-white/40 mb-3 uppercase flex justify-between items-center select-none">
            <span>錯題溫故 (點擊隨時複習)</span>
            {incorrectAnswers.length > 0 && (
              <button
                onClick={() => {
                  setIncorrectAnswers([]);
                  setActiveReviewAnswer(null);
                }}
                className="text-[10px] text-white/30 hover:text-cinnabar transition-colors cursor-pointer"
              >
                清空記錄
              </button>
            )}
          </div>
          {incorrectAnswers.length === 0 ? (
            <div className="text-xs font-serif text-white/30 italic">
              尚無錯誤記錄，勇於試錯以深化記憶
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto pr-2">
                {incorrectAnswers.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      setActiveReviewAnswer(
                        activeReviewAnswer?.char === item.char &&
                          activeReviewAnswer?.stageTitle === item.stageTitle
                          ? null
                          : item
                      )
                    }
                    className={`px-3 py-1.5 border text-xs font-serif transition-all rounded-sm flex items-center gap-1.5 cursor-pointer
                      ${
                        activeReviewAnswer?.char === item.char &&
                        activeReviewAnswer?.stageTitle === item.stageTitle
                          ? 'border-cinnabar bg-cinnabar/20 text-white'
                          : 'border-red-500/20 bg-red-950/20 text-red-200 hover:border-red-500/50 hover:bg-red-950/40'
                      }`}
                  >
                    <span className="text-cinnabar font-bold">#</span>
                    <span>{item.char}</span>
                    <span className="text-[10px] text-white/30">
                      ({item.stageTitle.split('：')[0]})
                    </span>
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {activeReviewAnswer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-red-950/10 border border-red-500/30 rounded-sm text-xs text-red-200/90 leading-relaxed font-sans relative"
                  >
                    <button
                      onClick={() => setActiveReviewAnswer(null)}
                      className="absolute top-2 right-2 text-white/50 hover:text-white text-sm cursor-pointer"
                    >
                      ×
                    </button>
                    <div className="font-bold mb-1 text-cinnabar">
                      【{activeReviewAnswer.stageTitle} · 字元：{activeReviewAnswer.char}】
                    </div>
                    <div>{activeReviewAnswer.feedback}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Right: Interaction Area (scrollable so next-stage button is never clipped) */}
      <div
        ref={rightPaneRef}
        className="w-full md:w-1/2 p-6 sm:p-8 md:p-12 lg:p-14 flex flex-col relative z-10 bg-black/20 md:overflow-y-auto"
      >
        <div className="my-auto mx-auto w-full max-w-md py-4">
          <AnimatePresence>
            {showQuestion && (
              <motion.div
                key={`interaction-${currentStage.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full"
              >
                <div className="text-center text-white/40 tracking-[0.5em] text-xs mb-6 uppercase">
                  請選擇符號
                </div>

                <motion.div
                  key={`${currentStage.id}-${shakeKey}`}
                  animate={shakeKey > 0 ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-3 gap-4 mb-8"
                >
                  {currentStage.options.map((opt, idx) => {
                    const isSelected = selectedOption?.char === opt.char;
                    const isSuccess = isSelected && opt.isCorrect;
                    const isFail = isSelected && !opt.isCorrect;

                    return (
                      <button
                        key={idx}
                        onClick={() => !selectedOption?.isCorrect && handleOptionClick(opt)}
                        disabled={selectedOption?.isCorrect}
                        className={`
                          aspect-square flex items-center justify-center text-4xl md:text-5xl font-serif border transition-all duration-300 cursor-pointer disabled:cursor-default
                          ${
                            isSuccess
                              ? 'bg-[#C8A078] border-[#C8A078] text-white shadow-[0_0_30px_rgba(200,160,120,0.6)] scale-105'
                              : isFail
                              ? 'bg-red-900/30 border-red-500/50 text-red-200'
                              : 'bg-transparent border-white/20 text-white hover:border-white/60 hover:bg-white/5'
                          }
                        `}
                      >
                        {opt.char}
                      </button>
                    );
                  })}
                </motion.div>

                {/* Feedback Area */}
                <div className="min-h-[100px] w-full">
                  <AnimatePresence mode="wait">
                    {selectedOption && !selectedOption.isCorrect && (
                      <motion.div
                        key={`fail-${selectedOption.char}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 border border-red-500/30 bg-red-900/10 text-red-200/90 font-sans tracking-widest text-sm leading-relaxed"
                      >
                        <span className="text-red-500 mr-2">✗</span> {selectedOption.feedback}
                      </motion.div>
                    )}

                    {selectedOption && selectedOption.isCorrect && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col w-full gap-4"
                      >
                        <div className="text-center text-[#C8A078] tracking-[0.2em] text-xs uppercase font-sans font-bold select-none">
                          字理考據 · 三字釋義複習
                        </div>
                        <div className="flex flex-col gap-3 w-full">
                          {currentStage.options.map((opt, idx) => (
                            <div
                              key={idx}
                              className={`p-3.5 border transition-all duration-300 rounded-sm text-left
                                ${
                                  opt.isCorrect
                                    ? 'border-[#C8A078] bg-[#C8A078]/10 text-[#E8C098]'
                                    : 'border-white/10 bg-white/5 text-white/70'
                                }`}
                            >
                              <div className="flex items-center gap-3 mb-1">
                                <span
                                  className={`text-2xl font-serif ${
                                    opt.isCorrect ? 'text-[#C8A078] font-bold' : 'text-white/60'
                                  }`}
                                >
                                  {opt.char}
                                </span>
                                <span
                                  className={`text-[10px] font-sans px-2 py-0.5 rounded-sm uppercase tracking-wider
                                    ${
                                      opt.isCorrect
                                        ? 'bg-[#C8A078]/20 text-[#E8C098]'
                                        : 'bg-white/10 text-white/40'
                                    }`}
                                >
                                  {opt.isCorrect ? '正確字義' : '旁系字義'}
                                </span>
                              </div>
                              <p className="text-xs font-serif leading-relaxed tracking-wider">
                                {opt.feedback}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="p-3.5 border border-[#C8A078]/30 bg-[#C8A078]/5 text-center text-sm font-serif italic text-[#E8C098]/90 tracking-wider">
                          {currentStage.successSemantic}
                        </div>

                        <div className="flex justify-center pt-1">
                          <button
                            onClick={nextStage}
                            className="px-10 py-3 bg-[#C8A078] text-white hover:bg-[#b08b63] transition-all tracking-[0.3em] font-sans text-xs font-bold rounded-sm shadow-md cursor-pointer"
                          >
                            {currentStageIndex < totalStages - 1
                              ? `進入第 ${currentStageIndex + 2} 幕`
                              : '查看完整結局'}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Helper component for typewriter effect with click-to-skip support
function TypewriterText({
  text,
  onComplete
}: {
  text: string;
  onComplete: () => void;
}) {
  const { displayedText, isDone, skip } = useTypewriter(text, 35);
  const hasNotifiedRef = useRef(false);

  useEffect(() => {
    hasNotifiedRef.current = false;
  }, [text]);

  useEffect(() => {
    if (isDone && !hasNotifiedRef.current) {
      hasNotifiedRef.current = true;
      const timeout = setTimeout(onComplete, 350);
      return () => clearTimeout(timeout);
    }
  }, [isDone, onComplete]);

  return (
    <div
      onClick={!isDone ? skip : undefined}
      title={!isDone ? '點擊快速顯示全文' : undefined}
      className={!isDone ? 'cursor-pointer group' : undefined}
    >
      <div className="text-lg sm:text-xl md:text-2xl font-serif text-white/80 leading-loose tracking-widest text-justify">
        {displayedText}
        {!isDone && <span className="animate-pulse">|</span>}
      </div>
      {!isDone && (
        <div className="mt-3 text-[11px] font-sans tracking-[0.2em] text-white/30 group-hover:text-white/60 transition-colors">
          點擊文字可立即顯示全文
        </div>
      )}
    </div>
  );
}
