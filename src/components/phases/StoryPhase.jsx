import React, { useEffect, useState } from 'react';
import { CheckCircle2, Volume2 } from 'lucide-react';
import { STORY_CHAPTERS } from '../../data/storyChapters.js';
import PatternStoryIllustration from '../shared/PatternStoryIllustration.jsx';
import ByteMascot from '../shared/ByteMascot.jsx';
import { speakByteLine } from '../../utils/narration.js';
import { getAudioUrl, playSFX, stopNarration, unlockAudio } from '../../utils/audio.js';

const STORY_VOICE_TIP =
  'Mathematics patterns power Pattern City! Look for steady steps, square layers, or a position rule like 3 n plus 2.';

export default function StoryPhase({
  storyPage = 0,
  storySolved = [],
  onChangePage,
  onSolveChapter,
  onCompleteStory,
  audioEnabled = true,
}) {
  const [pickedOption, setPickedOption] = useState(null);
  const [chapterMsg, setChapterMsg] = useState('');
  const chapter = STORY_CHAPTERS[storyPage] || STORY_CHAPTERS[0];
  const isChapterSolved = storySolved.includes(chapter.id);

  useEffect(() => {
    setPickedOption(null);
    setChapterMsg('');
    if (audioEnabled) {
      speakByteLine(`${chapter.title}. ${chapter.shortText}`, chapter.byteMood, true);
      const nextChapter = STORY_CHAPTERS[storyPage + 1];
      if (nextChapter?.shortText) {
        getAudioUrl(nextChapter.shortText, 'statement').catch(() => {});
      }
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [storyPage, audioEnabled, chapter.title, chapter.shortText, chapter.byteMood]);

  const handleSolveMiniChallenge = (opt) => {
    unlockAudio();
    setPickedOption(opt);
    const challenge = chapter.miniChallenge;
    if (opt === challenge.correct) {
      playSFX('correct');
      setChapterMsg(challenge.successMsg);
      onSolveChapter(chapter.id);
      speakByteLine(challenge.successMsg, 'celebration', audioEnabled);
    } else {
      playSFX('wrong');
      setChapterMsg('Not quite! Check the pattern step and try another choice.');
    }
  };

  const progressPct = ((storyPage + 1) / STORY_CHAPTERS.length) * 100;

  return (
    <div className="main-stage">
      <div className="phase-container">
        <div className="glass-card phase-card">
          <div className="phase-band phase-band--story" />

          {/* Progress Track + Voice Tip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  flex: 1,
                  height: 9,
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.14)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progressPct}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #fde047, #fb923c)',
                    borderRadius: 999,
                    transition: 'width 0.35s ease',
                    boxShadow: '0 0 12px rgba(250, 204, 21, 0.65)',
                  }}
                />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#ffffff', fontSize: '0.95rem' }}>
                {storyPage + 1} / {STORY_CHAPTERS.length}
              </span>
            </div>

            <button
              type="button"
              className="listen-pill-btn"
              onClick={() => {
                unlockAudio();
                speakByteLine(STORY_VOICE_TIP, 'explaining', true);
              }}
            >
              <Volume2 size={15} />
              <span>Pattern City Tip (Voice)</span>
            </button>
          </div>

          <div className="split-grid-2" style={{ alignItems: 'center', gap: 24, marginTop: 8 }}>
            {/* LEFT: Bright Pastel Pattern City Scene */}
            <div
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                border: '2.5px solid rgba(255, 255, 255, 0.32)',
                boxShadow: '0 16px 38px rgba(0, 0, 0, 0.45)',
                background: '#e0e7ff',
              }}
            >
              <PatternStoryIllustration sceneType={chapter.sceneType} solved={isChapterSolved} />
            </div>

            {/* RIGHT: Story Narration + Interactive Math Decision + White Byte Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 2.7vw, 2.05rem)',
                  lineHeight: 1.15,
                  color: '#facc15',
                }}
              >
                {chapter.title}
              </h2>

              <p style={{ fontSize: '1.08rem', lineHeight: 1.6, color: '#f8fafc', fontWeight: 700 }}>
                {chapter.shortText}
              </p>

              {/* Interactive Mini Math Decision to Restore District */}
              <div className="glossy-panel-cyan" style={{ padding: 14 }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 900, color: '#38bdf8', marginBottom: 8 }}>
                  ⚡ INTERACTIVE REPAIR CHECK · {chapter.miniChallenge.question}
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {chapter.miniChallenge.options.map((opt) => {
                    const isCorrect = opt === chapter.miniChallenge.correct;
                    const chosen = pickedOption === opt || (isChapterSolved && isCorrect);
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={`sim-gloss-chip ${chosen ? 'active' : ''}`}
                        onClick={() => handleSolveMiniChallenge(opt)}
                      >
                        {opt} {chosen && isCorrect ? '✓' : ''}
                      </button>
                    );
                  })}
                </div>
                {(chapterMsg || isChapterSolved) && (
                  <div style={{ marginTop: 8, fontSize: '0.88rem', fontWeight: 800, color: '#86efac', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle2 size={15} /> {chapterMsg || chapter.miniChallenge.successMsg}
                  </div>
                )}
              </div>

              {/* Golden Sparkle Quote */}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 16,
                  background: 'rgba(30, 14, 69, 0.92)',
                  border: '2px solid rgba(250, 204, 21, 0.55)',
                  color: '#fde047',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1rem',
                  textAlign: 'center',
                }}
              >
                ✨ &ldquo;{chapter.highlightQuote}&rdquo; ✨
              </div>

              {/* Crisp White Byte Reaction Card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 16px',
                  borderRadius: 20,
                  background: '#ffffff',
                  color: '#0c031d',
                  boxShadow: '0 10px 26px rgba(0, 0, 0, 0.38)',
                }}
              >
                <ByteMascot expression={isChapterSolved ? 'celebration' : chapter.byteMood} size={58} />
                <p style={{ flex: 1, fontFamily: 'var(--font-display)', fontSize: '1rem', lineHeight: 1.35, margin: 0 }}>
                  {chapter.byteLine}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    speakByteLine(`${chapter.title}. ${chapter.shortText}`, chapter.byteMood, true);
                  }}
                  aria-label="Listen to story page"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: 'none',
                    background: '#2d1b6b',
                    color: '#fde047',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <Volume2 size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Storybook Footer Controls */}
          <div
            style={{
              width: '100%',
              maxWidth: 780,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              margin: '22px auto 0',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              className="btn btn-secondary"
              disabled={storyPage === 0}
              style={{ minWidth: 130 }}
              onClick={() => {
                unlockAudio();
                playSFX('click');
                onChangePage(Math.max(0, storyPage - 1));
              }}
            >
              ← Back
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {STORY_CHAPTERS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Story chapter ${i + 1}`}
                  onClick={() => {
                    unlockAudio();
                    playSFX('click');
                    onChangePage(i);
                  }}
                  style={{
                    width: i === storyPage ? 16 : 12,
                    height: i === storyPage ? 16 : 12,
                    borderRadius: '50%',
                    border: 'none',
                    background: i === storyPage ? '#facc15' : 'rgba(255, 255, 255, 0.32)',
                    boxShadow: i === storyPage ? '0 0 14px rgba(250, 204, 21, 0.9)' : 'none',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>

            {storyPage < STORY_CHAPTERS.length - 1 ? (
              <button
                type="button"
                className="btn btn-gold"
                style={{ minWidth: 145 }}
                onClick={() => {
                  unlockAudio();
                  playSFX('click');
                  onChangePage(storyPage + 1);
                }}
              >
                Next Chapter →
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-gold"
                style={{ minWidth: 195 }}
                onClick={() => {
                  playSFX('celebrate');
                  onCompleteStory();
                }}
              >
                Enter Math Pattern Lab! →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
