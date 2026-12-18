import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  MessageSquareQuote,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Award,
  Clock,
} from 'lucide-react';
import { CurriculumUnit } from '../types';

interface ListeningComprehensionTabProps {
  currentUnit: CurriculumUnit;
  onScoreUpdate: (score: number, total: number, completed: boolean) => void;
  onNextTab?: () => void;
}

export const ListeningComprehensionTab: React.FC<ListeningComprehensionTabProps> = ({
  currentUnit,
  onScoreUpdate,
  onNextTab,
}) => {
  const listeningConfig = currentUnit.listening;

  if (!listeningConfig) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center border-2 border-slate-900/10 shadow-sm">
        <p className="text-slate-600 font-medium">No dialogue or quiz configured for this lesson.</p>
      </div>
    );
  }

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(98); // ~1:38 min
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Hidden/collapsible dialogue script state (hidden by default as requested)
  const [showTranscript, setShowTranscript] = useState<boolean>(false);

  // Quiz state: selected options mapping { [questionId]: optionIndex }
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  // Calculate quiz score
  const totalQuestions = listeningConfig.questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = listeningConfig.questions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);
  const isAllAnswered = answeredCount === totalQuestions;

  // Report score to parent
  useEffect(() => {
    onScoreUpdate(correctCount, totalQuestions, isAllAnswered);
  }, [correctCount, totalQuestions, isAllAnswered, onScoreUpdate]);

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn('Audio play error:', err);
      });
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleRestart = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    setCurrentTime(0);
    if (!isPlaying) {
      audioRef.current.play().then(() => setIsPlaying(true));
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
    setShowExplanations((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setShowExplanations({});
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hidden native audio element */}
      <audio
        ref={audioRef}
        src="/api/dialogue-audio"
        preload="metadata"
      />

      {/* 1. Header Card with Play Button next to the text */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[28px] p-6 sm:p-8 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-44 h-44 bg-purple-50 rounded-full -mr-16 -mt-16 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl flex items-start gap-4 sm:gap-5">
            {/* Play/Pause button right next to the title & description */}
            <button
              id="dialogue-play-button"
              onClick={togglePlay}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_4px_0_0_#581c87] active:translate-y-0.5 cursor-pointer transition-all ${
                isPlaying
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-[0_4px_0_0_#b45309]'
                  : 'bg-purple-600 hover:bg-purple-700 text-white shadow-[0_4px_0_0_#581c87]'
              }`}
              title={isPlaying ? 'Pause conversation' : 'Play conversation audio'}
              aria-label={isPlaying ? 'Pause dialogue audio' : 'Play dialogue audio'}
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 fill-current" />
              ) : (
                <Play className="w-7 h-7 fill-current ml-1" />
              )}
            </button>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-black uppercase tracking-wider mb-2">
                <MessageSquareQuote className="w-3.5 h-3.5 text-purple-700" />
                <span>Gateway to the World B1+ • Audio Dialogue</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display tracking-tight">
                Circles of Friendship & Human Bonds
              </h2>
              <p className="text-slate-600 font-medium text-xs sm:text-sm mt-1 leading-relaxed">
                Listen to the dialogue between Maya and Alex, then complete the quiz below.
              </p>
            </div>
          </div>

          {/* Quick Score Tag */}
          <div className="shrink-0 bg-slate-50 border-2 border-slate-900/10 px-5 py-3 rounded-2xl flex flex-col items-center justify-center min-w-[140px]">
            <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Quiz Score</span>
            <span className="text-2xl font-black text-purple-700 font-display">
              {correctCount} / {totalQuestions}
            </span>
            <span className="text-[11px] font-bold text-slate-500 mt-0.5">
              {answeredCount === totalQuestions ? 'Completed' : `${answeredCount}/${totalQuestions} Answered`}
            </span>
          </div>
        </div>

        {/* Audio Player Controls Bar directly on the page */}
        <div className="mt-6 pt-5 border-t border-slate-100 bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-xl bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center cursor-pointer transition-all shadow-sm"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>
            <button
              onClick={handleRestart}
              className="w-9 h-9 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 flex items-center justify-center cursor-pointer transition-all"
              title="Restart from beginning"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Scrubber / Progress bar */}
          <div className="flex-1 w-full flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-slate-600 min-w-[34px] text-right">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.5}
              value={currentTime}
              onChange={handleSeek}
              className="w-full accent-purple-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <span className="text-xs font-mono font-bold text-slate-400 min-w-[34px]">
              {formatTime(duration)}
            </span>
          </div>

          {/* Volume Mute Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleMute}
              className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-300 cursor-pointer transition-all"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">
              Maya & Alex
            </span>
          </div>
        </div>

        {/* 2. Hidden Dialogue Script Toggle (Hidden as previously requested) */}
        <div className="mt-5 border border-slate-200 rounded-2xl overflow-hidden bg-white">
          <button
            id="toggle-dialogue-script-btn"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="w-full px-5 py-3.5 flex items-center justify-between text-left font-extrabold text-sm text-slate-800 hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <MessageSquareQuote className="w-4 h-4 text-purple-600" />
              <span>Dialogue Script & Transcript</span>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                {listeningConfig.transcript.length} turns
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-700">
              <span>{showTranscript ? 'Hide text' : 'Show text'}</span>
              {showTranscript ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
          </button>

          {/* Collapsible script body */}
          {showTranscript && (
            <div className="p-5 space-y-4 bg-slate-50/50 border-t border-slate-200 animate-in fade-in duration-200">
              {listeningConfig.transcript.map((line) => {
                const isMaya = line.speaker.toLowerCase().includes('maya');
                return (
                  <div
                    key={line.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isMaya
                        ? 'bg-purple-50/60 border-purple-200'
                        : 'bg-blue-50/60 border-blue-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs text-white ${
                            isMaya ? 'bg-purple-600' : 'bg-blue-600'
                          }`}
                        >
                          {line.speaker.charAt(0)}
                        </span>
                        <span className="font-extrabold text-xs text-slate-900">{line.speaker}</span>
                        <span className="text-[10px] font-bold text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                          {isMaya ? 'Host' : 'Psychologist'}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 font-mono">{line.time}</span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed font-medium pl-8">
                      {line.text}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 3. Comprehension Quiz Section */}
      <div className="bg-white border-2 border-slate-900/10 rounded-[28px] p-6 sm:p-8 shadow-[0_8px_0_0_rgba(15,23,42,0.06)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span>Comprehension Quiz • 6 Questions</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
              Dialogue Comprehension Quiz
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
              Select the best answer for each question based on the audio conversation.
            </p>
          </div>

          <button
            onClick={handleResetQuiz}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-300 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Quiz</span>
          </button>
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {listeningConfig.questions.map((q, qIndex) => {
            const selectedOpt = selectedAnswers[q.id];
            const isAnswered = selectedOpt !== undefined;
            const isCorrect = isAnswered && selectedOpt === q.correctIndex;
            const showExplanation = showExplanations[q.id];

            return (
              <div
                key={q.id}
                id={`listening-question-${q.id}`}
                className={`p-5 sm:p-6 rounded-2xl border-2 transition-all ${
                  !isAnswered
                    ? 'border-slate-200 bg-white'
                    : isCorrect
                    ? 'border-emerald-500 bg-emerald-50/20 shadow-[0_4px_0_0_#10b981]'
                    : 'border-rose-300 bg-rose-50/20 shadow-[0_4px_0_0_#f43f5e]'
                }`}
              >
                {/* Question Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-black text-xs shrink-0 mt-0.5">
                      {qIndex + 1}
                    </span>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-slate-900 leading-snug">
                        {q.question}
                      </h4>
                      {q.timestamp && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 mt-1">
                          <Clock className="w-3 h-3" />
                          <span>Discussed at ~{q.timestamp} in dialogue</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {isAnswered && (
                    <span className="shrink-0">
                      {isCorrect ? (
                        <div className="inline-flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Correct</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1 text-xs font-black text-rose-700 bg-rose-100 px-2.5 py-1 rounded-full border border-rose-300">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Check Again</span>
                        </div>
                      )}
                    </span>
                  )}
                </div>

                {/* Options List */}
                <div className="space-y-2.5">
                  {q.options.map((optionText, optIdx) => {
                    const isThisSelected = selectedOpt === optIdx;
                    const isThisTheCorrectAnswer = optIdx === q.correctIndex;

                    let optionStyle =
                      'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800';

                    if (isAnswered) {
                      if (isThisTheCorrectAnswer) {
                        optionStyle = 'border-emerald-500 bg-emerald-100/70 text-emerald-950 font-bold';
                      } else if (isThisSelected && !isCorrect) {
                        optionStyle = 'border-rose-400 bg-rose-100/70 text-rose-950';
                      } else {
                        optionStyle = 'border-slate-200 opacity-60 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full p-3.5 rounded-xl border-2 text-left text-xs sm:text-sm font-medium transition-all flex items-start gap-3 cursor-pointer ${optionStyle}`}
                      >
                        <span className="w-6 h-6 rounded-lg bg-white border border-slate-300 text-slate-700 flex items-center justify-center text-xs font-black shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="flex-1 leading-relaxed">{optionText}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Pedagogical Explanation Box */}
                {showExplanation && (
                  <div className="mt-4 p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed animate-in fade-in duration-150">
                    <span className="font-extrabold text-purple-700 block mb-1">
                      💡 Pedagogical Note & Explanation:
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Completion Footer Card */}
        {isAllAnswered && (
          <div className="p-6 rounded-2xl bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-[0_6px_0_0_#4338ca] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h4 className="font-black text-lg font-display">
                  {correctCount === totalQuestions
                    ? 'Flawless Comprehension Score! 🌟'
                    : `Quiz Completed: ${correctCount} of ${totalQuestions} Correct`}
                </h4>
                <p className="text-xs sm:text-sm text-purple-100 font-medium">
                  {correctCount >= 4
                    ? 'Great work understanding the relationship concepts and key phrases!'
                    : 'Good attempt! You can replay the audio or review the dialogue script above.'}
                </p>
              </div>
            </div>

            {onNextTab && (
              <button
                onClick={onNextTab}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-black text-sm shadow-[0_4px_0_0_#cbd5e1] hover:-translate-y-0.5 cursor-pointer transition-all shrink-0"
              >
                <span>Continue to Reflection & Submit</span>
                <ArrowRight className="w-4 h-4 text-purple-600" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
