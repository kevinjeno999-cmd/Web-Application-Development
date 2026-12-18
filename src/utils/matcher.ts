import {
  ACTIVITY_PRESETS,
  ActivityId,
  ActivityPreset,
  GENRE_PROFILES,
  GenreProfile,
  VOCAL_LABELS,
  VocalLevel,
} from '../data/moodData';

export interface TunerSettings {
  activityId: ActivityId;
  energy: number;
  bpm: number;
  vocalLevel: VocalLevel;
}

export interface RankedGenreMatch {
  profile: GenreProfile;
  score: number;
  bpmMid: number;
  fitLabel: string;
}

export function getTempoBandLabel(bpm: number): string {
  if (bpm < 78) return 'Downtempo Drift';
  if (bpm < 98) return 'Lo-Fi / Steady Pocket';
  if (bpm < 118) return 'Mid-Tempo Groove';
  if (bpm < 138) return 'Upbeat Drive';
  return 'High-Tempo Sprint';
}

export function getEnergyBandLabel(energy: number): string {
  if (energy <= 2) return 'Restorative Calm';
  if (energy <= 4) return 'Low-Friction Focus';
  if (energy <= 6) return 'Warm Momentum';
  if (energy <= 8) return 'Active Lift';
  return 'Peak Output';
}

export function getActivityById(id: ActivityId): ActivityPreset {
  return ACTIVITY_PRESETS.find((item) => item.id === id) ?? ACTIVITY_PRESETS[0];
}

export function rankGenres(settings: TunerSettings): RankedGenreMatch[] {
  const { activityId, energy, bpm, vocalLevel } = settings;

  const ranked = GENRE_PROFILES.map((profile) => {
    const bpmMid = Math.round((profile.bpmMin + profile.bpmMax) / 2);

    // Zero penalty inside the profile's natural BPM window; smooth distance outside
    let bpmDiff = 0;
    if (bpm < profile.bpmMin) {
      bpmDiff = profile.bpmMin - bpm;
    } else if (bpm > profile.bpmMax) {
      bpmDiff = bpm - profile.bpmMax;
    } else {
      // Tiny tie-breaker toward center of the band
      bpmDiff = Math.abs(bpm - bpmMid) * 0.12;
    }

    const bpmPenalty = (bpmDiff / 45) * 38;
    const energyPenalty = (Math.abs(energy - profile.idealEnergy) / 9) * 32;
    const vocalPenalty = Math.abs(vocalLevel - profile.vocalFit) * 18;
    const affinityBonus = profile.activityAffinities.includes(activityId) ? 7 : 0;

    const rawScore = 100 - bpmPenalty - energyPenalty - vocalPenalty + affinityBonus;
    const score = Math.max(12, Math.min(100, Math.round(rawScore)));

    let fitLabel = 'Exploratory Match';
    if (score >= 88) fitLabel = 'Exact Acoustic Fit';
    else if (score >= 74) fitLabel = 'Strong Alternate';
    else if (score >= 58) fitLabel = 'Genre Crossover';

    return {
      profile,
      score,
      bpmMid,
      fitLabel,
    };
  });

  return ranked.sort((a, b) => b.score - a.score);
}

export function buildMatchRationale(
  profile: GenreProfile,
  settings: TunerSettings,
  isCustomized: boolean
): string {
  const activity = getActivityById(settings.activityId);
  const vocalInfo = VOCAL_LABELS[settings.vocalLevel];
  const tempoBand = getTempoBandLabel(settings.bpm).toLowerCase();

  if (!isCustomized) {
    return `Calibrated for ${activity.label.toLowerCase()}: ${profile.name} sits naturally in the ${profile.bpmMin}–${profile.bpmMax} BPM pocket with ${profile.vocalSummary.toLowerCase()}. ${activity.cognitiveNote}`;
  }

  const vocalPhrase =
    settings.vocalLevel === 0
      ? 'keeping lyrics completely out of the mix'
      : settings.vocalLevel === 1
        ? 'blending sparse, atmospheric vocal hooks'
        : 'putting expressive lead vocals forward';

  return `Tuned to your custom ${settings.bpm} BPM (${tempoBand}) target at energy ${settings.energy}/10 while ${vocalPhrase}. ${profile.textureNote}`;
}

export function formatPlaylistBrief(
  profile: GenreProfile,
  settings: TunerSettings,
  rationale: string
): string {
  const activity = getActivityById(settings.activityId);
  const vocalInfo = VOCAL_LABELS[settings.vocalLevel];

  return [
    `TEMPO & TONE — PLAYLIST BRIEF`,
    `Activity: ${activity.label}`,
    `Matched Genre: ${profile.name} (${profile.tempoCategory})`,
    `Target Cadence: ${settings.bpm} BPM (Genre Window: ${profile.bpmMin}–${profile.bpmMax} BPM)`,
    `Energy / Vocals: ${settings.energy}/10 · ${vocalInfo.label}`,
    ``,
    `Why It Fits:`,
    rationale,
    ``,
    `Instrumentation: ${profile.instrumentation}`,
    `Seed Artists: ${profile.artistAnchors.join(', ')}`,
    `Search Keywords: ${profile.playlistKeywords.join(' / ')}`,
  ].join('\n');
}
