import { useEffect, useRef, useState } from 'react';
import {
  FileText,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { QrAudioConfig } from '../data/qrAudioData';

interface QrAudioLandingPageProps {
  audioConfig: QrAudioConfig;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function QrAudioLandingPage({ audioConfig }: QrAudioLandingPageProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [transcriptLang, setTranscriptLang] = useState<'en' | 'el'>('en');

  // Attempt automatic playback as soon as the page opens
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    setCurrentTime(0);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          // Browser prevented unmuted autoplay without prior user interaction
          setIsPlaying(false);
          setAutoplayBlocked(true);
        });
    }
  }, [audioConfig.filename]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        setAutoplayBlocked(false);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = Number(e.target.value);
    setCurrentTime(targetTime);
    if (audioRef.current) {
      audioRef.current.currentTime = targetTime;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      const nextMuted = !audioRef.current.muted;
      audioRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const handleRestart = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      audioRef.current.play().then(() => setIsPlaying(true));
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="min-h-dvh w-full flex flex-col items-center justify-center p-4 sm:p-6 bg-[#F6F1E7] text-[#1F1B16] selection:bg-[#354A34]/20">
      {/* Hidden Native Audio Element */}
      <audio
        ref={audioRef}
        src={`/${audioConfig.filename}`}
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      <div className="w-full max-w-sm sm:max-w-md flex flex-col items-center text-center">
        {/* Minimal Hippocrates Portrait */}
        <div className="relative mb-5 sm:mb-6">
          <div className="w-52 sm:w-64 aspect-square rounded-2xl overflow-hidden border border-[#D8CEBC] bg-[#FBF8F2] shadow-sm">
            <img
              src="/src/assets/images/guide_hippocrates_portrait_1795885893946.jpg"
              alt="Hippocrates"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Small Audio Player with Basic Playback Controls */}
        <div className="w-full rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-4 sm:p-5 shadow-xs">
          {/* Autoplay blocked prompt */}
          {autoplayBlocked && !isPlaying && (
            <div className="animate-fade-in mb-3 text-xs font-medium text-[#A14A3B]">
              Tap the play button to start listening
            </div>
          )}

          {/* Interactive Progress Bar & Times */}
          <div className="space-y-1.5 mb-3.5">
            <div className="relative w-full h-2 rounded-full bg-[#EDE5D5] overflow-hidden flex items-center">
              <div
                className="h-full bg-[#354A34] transition-all duration-100 ease-linear"
                style={{ width: `${progressPercent}%` }}
              />
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek audio"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>

            <div className="flex justify-between text-[11px] sm:text-xs text-[#5A5247] tabular-nums font-mono px-0.5">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Playback Controls Row */}
          <div className="flex items-center justify-between px-2">
            <button
              type="button"
              onClick={handleRestart}
              className="w-9 h-9 rounded-full text-[#5A5247] hover:text-[#1F1B16] hover:bg-[#EDE5D5]/60 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Restart audio from beginning"
              title="Restart"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
            </button>

            {/* Main Play / Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              className={`w-12 h-12 rounded-full bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] flex items-center justify-center transition-all shadow-sm cursor-pointer ${
                autoplayBlocked && !isPlaying ? 'ring-4 ring-[#B8892B]/40 animate-pulse' : ''
              }`}
              aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            {/* Mute / Unmute Button */}
            <button
              type="button"
              onClick={toggleMute}
              className="w-9 h-9 rounded-full text-[#5A5247] hover:text-[#1F1B16] hover:bg-[#EDE5D5]/60 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-[#A14A3B]" strokeWidth={1.75} />
              ) : (
                <Volume2 className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Small Button to Open Full Text Transcript */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowTranscript(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D8CEBC] bg-[#FBF8F2] hover:bg-[#EDE5D5] text-xs font-medium text-[#354A34] hover:text-[#1F1B16] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            <span>Read Full Transcript</span>
          </button>
        </div>
      </div>

      {/* Full Text Transcript Modal / Sheet */}
      {showTranscript && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="transcript-title"
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1B16]/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg max-h-[82dvh] rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] shadow-xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="px-5 py-3.5 border-b border-[#D8CEBC] flex items-center justify-between bg-[#EDE5D5]/70 shrink-0">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#354A34]" strokeWidth={1.75} />
                <h2
                  id="transcript-title"
                  className="font-serif text-base sm:text-lg font-semibold text-[#1F1B16]"
                >
                  {audioConfig.title[transcriptLang]}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {/* Language Switcher for Transcript */}
                <div className="flex rounded-lg border border-[#D8CEBC] bg-[#FBF8F2] p-0.5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setTranscriptLang('en')}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      transcriptLang === 'en'
                        ? 'bg-[#354A34] text-[#FBF8F2]'
                        : 'text-[#5A5247] hover:text-[#1F1B16]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setTranscriptLang('el')}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      transcriptLang === 'el'
                        ? 'bg-[#354A34] text-[#FBF8F2]'
                        : 'text-[#5A5247] hover:text-[#1F1B16]'
                    }`}
                  >
                    ΕΛ
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTranscript(false)}
                  className="w-8 h-8 rounded-full text-[#5A5247] hover:text-[#1F1B16] hover:bg-[#D8CEBC]/50 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close transcript"
                >
                  <X className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Transcript Body */}
            <div className="p-5 sm:p-6 overflow-y-auto archival-scrollbar text-left space-y-3.5 text-sm sm:text-base leading-relaxed text-[#3D362D] font-serif">
              {audioConfig.transcript[transcriptLang].map((paragraph, idx) => (
                <p key={idx} className="indent-2">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-[#D8CEBC] bg-[#EDE5D5]/50 flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setShowTranscript(false)}
                className="px-4 py-1.5 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
