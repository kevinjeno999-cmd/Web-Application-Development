/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  ACTIVITY_PRESETS,
  ActivityId,
  VOCAL_LABELS,
  VocalLevel,
} from './data/moodData';
import {
  buildMatchRationale,
  formatPlaylistBrief,
  getActivityById,
  getEnergyBandLabel,
  getTempoBandLabel,
  rankGenres,
} from './utils/matcher';
import { CadenceGraphic } from './components/CadenceGraphic';
import standaloneHtmlSource from '../playlist-mood-matcher.html?raw';

const VOCAL_OPTIONS: VocalLevel[] = [0, 1, 2];

export default function App() {
  const initialActivity = ACTIVITY_PRESETS[0];

  const [activityId, setActivityId] = useState<ActivityId>(initialActivity.id);
  const [energy, setEnergy] = useState<number>(initialActivity.defaultEnergy);
  const [bpm, setBpm] = useState<number>(initialActivity.defaultBpm);
  const [vocalLevel, setVocalLevel] = useState<VocalLevel>(initialActivity.defaultVocal);
  const [selectedOverrideId, setSelectedOverrideId] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'saved'>('idle');

  const activitiesSectionRef = useRef<HTMLElement | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);
  const downloadTimeoutRef = useRef<number | null>(null);

  const activeActivity = useMemo(() => getActivityById(activityId), [activityId]);

  const isCustomized =
    energy !== activeActivity.defaultEnergy ||
    bpm !== activeActivity.defaultBpm ||
    vocalLevel !== activeActivity.defaultVocal;

  const tunerSettings = useMemo(
    () => ({ activityId, energy, bpm, vocalLevel }),
    [activityId, energy, bpm, vocalLevel]
  );

  const rankedMatches = useMemo(() => rankGenres(tunerSettings), [tunerSettings]);

  const primaryMatch = useMemo(() => {
    if (selectedOverrideId) {
      const override = rankedMatches.find((item) => item.profile.id === selectedOverrideId);
      if (override) return override;
    }
    return rankedMatches[0];
  }, [rankedMatches, selectedOverrideId]);

  const runnerUps = useMemo(
    () =>
      rankedMatches
        .filter((item) => item.profile.id !== primaryMatch.profile.id)
        .slice(0, 3),
    [rankedMatches, primaryMatch]
  );

  const rationale = useMemo(
    () =>
      buildMatchRationale(
        primaryMatch.profile,
        tunerSettings,
        isCustomized || Boolean(selectedOverrideId)
      ),
    [primaryMatch.profile, tunerSettings, isCustomized, selectedOverrideId]
  );

  const selectActivity = (id: ActivityId, scrollIntoView = false) => {
    const preset = getActivityById(id);
    setActivityId(preset.id);
    setEnergy(preset.defaultEnergy);
    setBpm(preset.defaultBpm);
    setVocalLevel(preset.defaultVocal);
    setSelectedOverrideId(null);

    if (scrollIntoView && activitiesSectionRef.current) {
      activitiesSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnergyChange = (next: number) => {
    setEnergy(next);
    setSelectedOverrideId(null);
  };

  const handleBpmChange = (next: number) => {
    setBpm(next);
    setSelectedOverrideId(null);
  };

  const handleVocalChange = (next: VocalLevel) => {
    setVocalLevel(next);
    setSelectedOverrideId(null);
  };

  const handleTuneToInspectedGenre = () => {
    const p = primaryMatch.profile;
    const midBpm = Math.round((p.bpmMin + p.bpmMax) / 2);
    const snappedBpm = Math.max(60, Math.min(170, Math.round(midBpm / 2) * 2));
    setEnergy(p.idealEnergy);
    setBpm(snappedBpm);
    setVocalLevel(p.vocalFit);
    setSelectedOverrideId(null);
  };

  const handleCopyBrief = async () => {
    const briefText = formatPlaylistBrief(primaryMatch.profile, tunerSettings, rationale);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(briefText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = briefText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } finally {
      setCopyStatus('copied');
      if (copyTimeoutRef.current) window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = window.setTimeout(() => setCopyStatus('idle'), 2200);
    }
  };

  const handleDownloadStandaloneHtml = () => {
    const blob = new Blob([standaloneHtmlSource], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'playlist-mood-matcher.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadStatus('saved');
    if (downloadTimeoutRef.current) window.clearTimeout(downloadTimeoutRef.current);
    downloadTimeoutRef.current = window.setTimeout(() => setDownloadStatus('idle'), 2200);
  };

  const energyFillPct = ((energy - 1) / 9) * 100;
  const bpmFillPct = ((bpm - 60) / 110) * 100;

  const profileMidBpm = Math.round(
    (primaryMatch.profile.bpmMin + primaryMatch.profile.bpmMax) / 2
  );
  const canSnapToInspected =
    Boolean(selectedOverrideId) &&
    (energy !== primaryMatch.profile.idealEnergy ||
      Math.abs(bpm - profileMidBpm) > 4 ||
      vocalLevel !== primaryMatch.profile.vocalFit);

  return (
    <div id="top" className="min-h-screen bg-[#121110] text-[#F5F0E8]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#121110]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#F5F0E8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E69B3A]"
          >
            Tempo &amp; Tone
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A69E92]"
          >
            <a
              href="#activities"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F0E8]"
            >
              Activities
            </a>
            <a
              href="#tuner"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F0E8]"
            >
              Tuner
            </a>
            <a
              href="#matches"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F0E8]"
            >
              Matches
            </a>
            <a
              href="#reference"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F0E8]"
            >
              Reference
            </a>
          </nav>

          <button
            type="button"
            onClick={handleDownloadStandaloneHtml}
            className="inline-flex items-center gap-2 rounded-lg bg-[#E69B3A] px-4 py-2 text-xs font-semibold text-[#121110] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F2AD52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B3A] cursor-pointer"
          >
            {downloadStatus === 'saved' ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Saved HTML</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download HTML</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 pb-16">
        {/* Compact Editorial Intro */}
        <section className="pt-11 pb-8">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5F0E8] max-w-[18ch] leading-[1.1]">
            Match the tempo to the task.
          </h1>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[#A69E92]">
            Choose an activity and dial in your energy, BPM target, and vocal tolerance to surface
            the right genre, instrumentation, and session pacing.
          </p>
        </section>

        {/* Main 2-Column Studio Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Console Column: Activities + 3-Channel Acoustic Tuner */}
          <div className="lg:col-span-5 space-y-7">
            <section
              id="activities"
              ref={activitiesSectionRef}
              aria-labelledby="activities-heading"
              className="scroll-mt-24"
            >
              <div className="mb-3.5 flex items-baseline justify-between gap-4">
                <h2
                  id="activities-heading"
                  className="font-display text-base font-semibold text-[#F5F0E8]"
                >
                  01. Select Routine
                </h2>
                <span className="text-xs text-[#A69E92]">6 calibrated presets</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {ACTIVITY_PRESETS.map((preset) => {
                  const isActive = preset.id === activityId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectActivity(preset.id)}
                      aria-pressed={isActive}
                      className={`group rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B3A] ${
                        isActive
                          ? 'border-[#E69B3A] bg-[#24211E]'
                          : 'border-white/[0.08] bg-[#1B1917] hover:border-white/[0.18] hover:bg-[#201D1A]'
                      }`}
                    >
                      <span
                        className={`block font-display text-[15px] font-semibold transition-colors ${
                          isActive ? 'text-[#E69B3A]' : 'text-[#F5F0E8]'
                        }`}
                      >
                        {preset.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-[#A69E92]">
                        {preset.shortDesc}
                      </span>
                      <span className="mt-2 block font-mono-tabular text-[11px] text-[#7A7267]">
                        {preset.defaultBpm} BPM · {preset.tempoStyle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section
              id="tuner"
              aria-labelledby="tuner-heading"
              className="scroll-mt-24 rounded-xl border border-white/[0.08] bg-[#1B1917] p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2
                  id="tuner-heading"
                  className="font-display text-base font-semibold text-[#F5F0E8]"
                >
                  02. Acoustic Tuner
                </h2>

                {(isCustomized || selectedOverrideId) && (
                  <button
                    type="button"
                    onClick={() => selectActivity(activityId)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E69B3A] whitespace-nowrap transition-colors hover:text-[#F2AD52] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B3A]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset preset</span>
                  </button>
                )}
              </div>

              <div className="mb-5">
                <CadenceGraphic
                  bpm={bpm}
                  energy={energy}
                  vocalLevel={vocalLevel}
                  genreBpmMin={primaryMatch.profile.bpmMin}
                  genreBpmMax={primaryMatch.profile.bpmMax}
                />
              </div>

              <div className="space-y-5">
                {/* Energy Channel */}
                <div>
                  <div className="mb-2.5 flex items-baseline justify-between gap-3">
                    <label
                      htmlFor="energy-fader"
                      className="text-sm font-semibold text-[#F5F0E8]"
                    >
                      Energy
                    </label>
                    <span className="font-mono-tabular text-xs text-[#A69E92]">
                      <strong className="font-medium text-[#F5F0E8]">{energy}/10</strong> ·{' '}
                      {getEnergyBandLabel(energy)}
                    </span>
                  </div>
                  <input
                    id="energy-fader"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={energy}
                    onChange={(e) => handleEnergyChange(Number(e.target.value))}
                    className="studio-fader"
                    style={{
                      background: `linear-gradient(to right, #E69B3A 0%, #E69B3A ${energyFillPct}%, #2C2824 ${energyFillPct}%, #2C2824 100%)`,
                    }}
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-[#7A7267]">
                    <span>Calm</span>
                    <span>High-Octane</span>
                  </div>
                </div>

                {/* Tempo Channel */}
                <div>
                  <div className="mb-2.5 flex items-baseline justify-between gap-3">
                    <label
                      htmlFor="bpm-fader"
                      className="text-sm font-semibold text-[#F5F0E8]"
                    >
                      Tempo Target
                    </label>
                    <span className="font-mono-tabular text-xs text-[#A69E92]">
                      <strong className="font-medium text-[#F5F0E8]">{bpm} BPM</strong> ·{' '}
                      {getTempoBandLabel(bpm)}
                    </span>
                  </div>
                  <input
                    id="bpm-fader"
                    type="range"
                    min={60}
                    max={170}
                    step={2}
                    value={bpm}
                    onChange={(e) => handleBpmChange(Number(e.target.value))}
                    className="studio-fader"
                    style={{
                      background: `linear-gradient(to right, #E69B3A 0%, #E69B3A ${bpmFillPct}%, #2C2824 ${bpmFillPct}%, #2C2824 100%)`,
                    }}
                  />
                  <div className="mt-1.5 flex justify-between font-mono-tabular text-[11px] text-[#7A7267]">
                    <span>60 BPM</span>
                    <span>170 BPM</span>
                  </div>
                </div>

                {/* Vocal Level Channel */}
                <div>
                  <div className="mb-2.5 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-[#F5F0E8]">Vocal Level</span>
                    <span className="text-xs text-[#A69E92]">
                      {VOCAL_LABELS[vocalLevel].short}
                    </span>
                  </div>

                  <div
                    role="group"
                    aria-label="Vocal level"
                    className="grid grid-cols-3 gap-1 rounded-lg border border-white/[0.08] bg-[#141311] p-1"
                  >
                    {VOCAL_OPTIONS.map((level) => {
                      const isActive = vocalLevel === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => handleVocalChange(level)}
                          aria-pressed={isActive}
                          className={`rounded-md px-2 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E69B3A] ${
                            isActive
                              ? 'bg-[#24211E] text-[#E69B3A] ring-1 ring-[#E69B3A]/40'
                              : 'text-[#A69E92] hover:text-[#F5F0E8]'
                          }`}
                        >
                          {VOCAL_LABELS[level].short}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2 text-xs text-[#A69E92]">
                    {VOCAL_LABELS[vocalLevel].detail}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Focal Stage: Primary Recommendation Spotlight + Runner-Up Alternatives */}
          <section
            id="matches"
            aria-labelledby="spotlight-heading"
            className="lg:col-span-7 scroll-mt-24 space-y-7"
          >
            <article className="rounded-xl border border-white/[0.08] bg-[#1B1917] p-6 sm:p-8">
              {/* Quiet unboxed typographic metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A69E92]">
                <span className="font-semibold text-[#E69B3A]">
                  {selectedOverrideId ? 'Inspecting Alternate' : 'Primary Match'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{primaryMatch.profile.tempoCategory}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  {primaryMatch.profile.bpmMin}–{primaryMatch.profile.bpmMax} BPM
                </span>
                <span aria-hidden="true">·</span>
                <span>{primaryMatch.profile.vocalSummary}</span>
              </div>

              <h2
                id="spotlight-heading"
                className="mt-2.5 font-display text-2xl sm:text-[32px] font-semibold leading-tight text-[#F5F0E8]"
              >
                {primaryMatch.profile.name}
              </h2>

              <p className="mt-3.5 max-w-[65ch] text-[15px] leading-relaxed text-[#D8D1C7]">
                {rationale}
              </p>

              <hr className="my-6 border-white/[0.08]" />

              {/* Acoustic Specifications (unboxed 3-column typographic strip) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <div className="text-xs text-[#7A7267]">Tempo Window</div>
                  <div className="mt-1 font-mono-tabular text-sm font-medium text-[#F5F0E8]">
                    {primaryMatch.profile.bpmMin}–{primaryMatch.profile.bpmMax} BPM
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#7A7267]">Vocal Profile</div>
                  <div className="mt-1 text-sm font-medium text-[#F5F0E8]">
                    {primaryMatch.profile.vocalSummary}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#7A7267]">Core Instruments</div>
                  <div className="mt-1 text-sm font-medium text-[#F5F0E8] leading-snug">
                    {primaryMatch.profile.instrumentation}
                  </div>
                </div>
              </div>

              <hr className="my-6 border-white/[0.08]" />

              {/* Session Pacing Arc */}
              <div>
                <h3 className="text-sm font-semibold text-[#F5F0E8] mb-3.5">
                  Suggested Session Pacing
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {primaryMatch.profile.sessionArc.map((step, index) => (
                    <div key={step.phase}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-semibold text-[#F5F0E8]">
                          0{index + 1}. {step.phase}
                        </span>
                        <span className="font-mono-tabular text-[11px] text-[#E69B3A] shrink-0">
                          {step.duration}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A69E92]">{step.cue}</p>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="my-6 border-white/[0.08]" />

              {/* Reference Artists & Search Keywords */}
              <div className="space-y-2.5 text-[13px]">
                <div className="flex flex-col sm:flex-row sm:gap-4">
                  <span className="text-[#7A7267] sm:w-28 shrink-0">Seed Artists</span>
                  <span className="text-[#D8D1C7]">
                    {primaryMatch.profile.artistAnchors.join(' · ')}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4">
                  <span className="text-[#7A7267] sm:w-28 shrink-0">Search Terms</span>
                  <span className="text-[#D8D1C7]">
                    {primaryMatch.profile.playlistKeywords.join(' · ')}
                  </span>
                </div>
              </div>

              {/* Spotlight Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.16] bg-[#24211E] px-4 py-2 text-xs font-medium text-[#F5F0E8] whitespace-nowrap transition-colors duration-150 hover:border-[#E69B3A] hover:bg-[#2B2723] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B3A]"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E69B3A]" aria-hidden="true" />
                      <span>Copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#A69E92]" aria-hidden="true" />
                      <span>Copy Playlist Brief</span>
                    </>
                  )}
                </button>

                {canSnapToInspected && (
                  <button
                    type="button"
                    onClick={handleTuneToInspectedGenre}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E69B3A] whitespace-nowrap transition-colors hover:text-[#F2AD52] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E69B3A]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tune faders to this genre</span>
                  </button>
                )}
              </div>
            </article>

            {/* Close Alternatives */}
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-base font-semibold text-[#F5F0E8]">
                  Close Alternatives
                </h3>
                <span className="text-xs text-[#A69E92]">Click any genre to inspect</span>
              </div>

              <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#1B1917] divide-y divide-white/[0.08]">
                {runnerUps.map((item) => (
                  <button
                    key={item.profile.id}
                    type="button"
                    onClick={() => setSelectedOverrideId(item.profile.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#221F1C] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E69B3A]"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#F5F0E8] truncate">
                        {item.profile.name}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#A69E92]">
                        <span>{item.profile.tempoCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          {item.profile.bpmMin}–{item.profile.bpmMax} BPM
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.profile.vocalSummary}</span>
                      </div>
                    </div>

                    <span className="text-xs font-medium text-[#A69E92] whitespace-nowrap shrink-0">
                      Inspect
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Full-Width Activity & Tempo Reference Matrix */}
        <section
          id="reference"
          aria-labelledby="reference-heading"
          className="mt-16 scroll-mt-24 border-t border-white/[0.08] pt-10"
        >
          <div className="mb-5">
            <h2
              id="reference-heading"
              className="font-display text-2xl font-semibold text-[#F5F0E8]"
            >
              Routine &amp; Tempo Reference
            </h2>
            <p className="mt-1.5 text-sm text-[#A69E92]">
              Compare calibrated tempo bands across all six routines. Select any row to load its
              studio preset.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#1B1917]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-semibold text-[#7A7267]">
                  <th className="px-5 py-3.5">Routine</th>
                  <th className="px-5 py-3.5">Tempo Style</th>
                  <th className="px-5 py-3.5">BPM Band</th>
                  <th className="px-5 py-3.5">Vocal Fit</th>
                  <th className="px-5 py-3.5">Suggested Genres</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-sm">
                {ACTIVITY_PRESETS.map((preset) => {
                  const isActive = preset.id === activityId;
                  return (
                    <tr
                      key={preset.id}
                      onClick={() => selectActivity(preset.id, true)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectActivity(preset.id, true);
                        }
                      }}
                      tabIndex={0}
                      className={`cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E69B3A] ${
                        isActive ? 'bg-[#24211E]' : 'hover:bg-[#211E1B]'
                      }`}
                    >
                      <td
                        className={`px-5 py-3.5 font-semibold ${
                          isActive ? 'text-[#E69B3A]' : 'text-[#F5F0E8]'
                        }`}
                      >
                        {preset.label}
                      </td>
                      <td className="px-5 py-3.5 text-[#D8D1C7]">{preset.tempoStyle}</td>
                      <td className="px-5 py-3.5 font-mono-tabular text-[#D8D1C7]">
                        {preset.bpmRangeLabel}
                      </td>
                      <td className="px-5 py-3.5 text-[#A69E92]">
                        {VOCAL_LABELS[preset.defaultVocal].short}
                      </td>
                      <td className="px-5 py-3.5 text-[#A69E92]">{preset.typicalGenres}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-[#7A7267]">
          <span>Tempo &amp; Tone — Playlist Mood Matcher</span>
          <button
            type="button"
            onClick={handleDownloadStandaloneHtml}
            className="text-[#A69E92] transition-colors hover:text-[#E69B3A] cursor-pointer"
          >
            Download standalone single HTML file
          </button>
        </div>
      </footer>
    </div>
  );
}
