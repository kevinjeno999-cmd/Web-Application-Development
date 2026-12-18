export type VocalLevel = 0 | 1 | 2;

export type ActivityId =
  | 'studying'
  | 'cleaning'
  | 'exercising'
  | 'deep-work'
  | 'cooking'
  | 'unwinding';

export interface ActivityPreset {
  id: ActivityId;
  label: string;
  shortDesc: string;
  defaultEnergy: number;
  defaultBpm: number;
  defaultVocal: VocalLevel;
  typicalGenres: string;
  bpmRangeLabel: string;
  tempoStyle: string;
  cognitiveNote: string;
}

export interface SessionPhase {
  phase: string;
  duration: string;
  cue: string;
}

export interface GenreProfile {
  id: string;
  name: string;
  tempoCategory: string;
  bpmMin: number;
  bpmMax: number;
  idealEnergy: number;
  vocalFit: VocalLevel;
  vocalSummary: string;
  instrumentation: string;
  textureNote: string;
  artistAnchors: string[];
  playlistKeywords: string[];
  sessionArc: SessionPhase[];
  activityAffinities: ActivityId[];
}

export const VOCAL_LABELS: Record<VocalLevel, { label: string; short: string; detail: string }> = {
  0: {
    label: 'Instrumental Only',
    short: 'Instrumental',
    detail: 'Zero lyrics to avoid verbal distraction',
  },
  1: {
    label: 'Light Vocals',
    short: 'Light Vocals',
    detail: 'Sparse hooks, textured harmonies, or wordless chops',
  },
  2: {
    label: 'Full Vocals',
    short: 'Full Vocals',
    detail: 'Front-and-center lyrics and sing-along choruses',
  },
};

export const ACTIVITY_PRESETS: ActivityPreset[] = [
  {
    id: 'studying',
    label: 'Studying',
    shortDesc: 'Reading, memorization & exam prep',
    defaultEnergy: 3,
    defaultBpm: 78,
    defaultVocal: 0,
    typicalGenres: 'Lo-Fi Beats, Felt Piano, Jazzhop',
    bpmRangeLabel: '70–88 BPM',
    tempoStyle: 'Lo-Fi & Steady',
    cognitiveNote:
      'Keeps working memory clear by pairing a predictable pocket with warm, non-lyrical textures.',
  },
  {
    id: 'cleaning',
    label: 'Cleaning',
    shortDesc: 'Tidying rooms, dishes & weekend resets',
    defaultEnergy: 7,
    defaultBpm: 118,
    defaultVocal: 2,
    typicalGenres: 'Nu-Disco, Classic Funk, Indie Pop',
    bpmRangeLabel: '112–128 BPM',
    tempoStyle: 'Upbeat Groove',
    cognitiveNote:
      'Buoyant four-on-the-floor momentum and bright vocal hooks turn repetitive chores into an easy rhythm.',
  },
  {
    id: 'exercising',
    label: 'Exercising',
    shortDesc: 'Running, HIIT circuits & strength sets',
    defaultEnergy: 9,
    defaultBpm: 162,
    defaultVocal: 1,
    typicalGenres: 'Drum & Bass, Driving Rock, Synthwave',
    bpmRangeLabel: '132–172 BPM',
    tempoStyle: 'High-Tempo Drive',
    cognitiveNote:
      'Locks stride and rep cadence onto propulsive percussion so perceived exertion feels lighter.',
  },
  {
    id: 'deep-work',
    label: 'Deep Work',
    shortDesc: 'Coding, writing & analytical flow',
    defaultEnergy: 4,
    defaultBpm: 102,
    defaultVocal: 0,
    typicalGenres: 'Minimal Electronica, Post-Rock, Chillhop',
    bpmRangeLabel: '92–114 BPM',
    tempoStyle: 'Instrumental Pulse',
    cognitiveNote:
      'Provides subtle forward motion without dramatic choruses or spoken words that interrupt syntax.',
  },
  {
    id: 'cooking',
    label: 'Cooking',
    shortDesc: 'Chopping, simmering & hosting dinner',
    defaultEnergy: 5,
    defaultBpm: 104,
    defaultVocal: 1,
    typicalGenres: 'Bossa Nova, Vinyl Jazz, Vintage Soul',
    bpmRangeLabel: '94–114 BPM',
    tempoStyle: 'Warm Mid-Tempo',
    cognitiveNote:
      'Organic acoustic instruments and relaxed swing create warm room presence without overpowering conversation.',
  },
  {
    id: 'unwinding',
    label: 'Unwinding',
    shortDesc: 'Evening decompressing & journaling',
    defaultEnergy: 1,
    defaultBpm: 66,
    defaultVocal: 0,
    typicalGenres: 'Tape Ambient, Felt Piano, Acoustic Folk',
    bpmRangeLabel: '60–76 BPM',
    tempoStyle: 'Downtempo Calm',
    cognitiveNote:
      'Slow harmonic decay and muted transients encourage slower breathing and nervous-system downshifting.',
  },
];

export const GENRE_PROFILES: GenreProfile[] = [
  {
    id: 'lofi-beats',
    name: 'Warm Lo-Fi Hip-Hop & Dusty Beats',
    tempoCategory: 'Lo-Fi',
    bpmMin: 72,
    bpmMax: 86,
    idealEnergy: 3,
    vocalFit: 0,
    vocalSummary: 'Instrumental Only',
    instrumentation: 'Rhodes chords, brushed snare loops, upright bass, gentle vinyl crackle',
    textureNote: 'Soft high-frequency roll-off creates a cozy acoustic cocoon with zero sharp spikes.',
    artistAnchors: ['Nujabes', 'J Dilla', 'Idealism', 'Kupla'],
    playlistKeywords: ['lo-fi study beats', 'dusty jazzhop instrumental', 'rainy desk beats'],
    sessionArc: [
      { phase: 'Settle In', duration: '0–10 min', cue: 'Sparse electric piano and rain textures at ~74 BPM' },
      { phase: 'Core Focus', duration: '10–45 min', cue: 'Steady boom-bap pocket with muted snare around 80 BPM' },
      { phase: 'Review & Wrap', duration: '45–60 min', cue: 'Beatless Rhodes pads to ease out of concentration' },
    ],
    activityAffinities: ['studying', 'unwinding', 'deep-work'],
  },
  {
    id: 'neo-classical',
    name: 'Neo-Classical Felt Piano & Strings',
    tempoCategory: 'Instrumental',
    bpmMin: 62,
    bpmMax: 78,
    idealEnergy: 2,
    vocalFit: 0,
    vocalSummary: 'Instrumental Only',
    instrumentation: 'Close-mic felt upright piano, solo cello, subtle tape reverb',
    textureNote: 'Intimate acoustic resonance keeps reading comprehension and long-form recall calm.',
    artistAnchors: ['Nils Frahm', 'Ólafur Arnalds', 'Max Richter', 'Hania Rani'],
    playlistKeywords: ['felt piano focus', 'modern classical study', 'quiet chamber strings'],
    sessionArc: [
      { phase: 'Quiet Entry', duration: '0–10 min', cue: 'Slow solo piano motifs with open negative space' },
      { phase: 'Sustained Study', duration: '10–45 min', cue: 'Arpeggiated felt piano layered with warm cello drones' },
      { phase: 'Cool Down', duration: '45–60 min', cue: 'Minimal sustained chords tapering into silence' },
    ],
    activityAffinities: ['studying', 'unwinding'],
  },
  {
    id: 'ambient-drift',
    name: 'Analog Tape Ambient & Horizon Drones',
    tempoCategory: 'Downtempo',
    bpmMin: 60,
    bpmMax: 72,
    idealEnergy: 1,
    vocalFit: 0,
    vocalSummary: 'Instrumental Only',
    instrumentation: 'Modular synth swells, bowed guitar, tape loops, field recordings',
    textureNote: 'Beatless harmonic washes dissolve clock awareness during late-night rest or quiet reading.',
    artistAnchors: ['Brian Eno', 'Stars of the Lid', 'Hiroshi Yoshimura', 'Hammock'],
    playlistKeywords: ['warm tape ambient', 'sleep & decompress drones', 'japanese environmental ambient'],
    sessionArc: [
      { phase: 'Exhale', duration: '0–10 min', cue: 'Warm low-pass synth pads masking household noise' },
      { phase: 'Deep Rest', duration: '10–40 min', cue: 'Slow-evolving harmonic drifts with no percussion' },
      { phase: 'Stillness', duration: '40–60 min', cue: 'Soft acoustic overtones fading to room tone' },
    ],
    activityAffinities: ['unwinding', 'studying'],
  },
  {
    id: 'chillhop-jazz',
    name: 'Chillhop & Golden-Hour Jazz Instrumentals',
    tempoCategory: 'Lo-Fi Groove',
    bpmMin: 82,
    bpmMax: 96,
    idealEnergy: 4,
    vocalFit: 0,
    vocalSummary: 'Instrumental Only',
    instrumentation: 'Clean hollow-body guitar, crisp rimshots, muted trumpet, warm sub-bass',
    textureNote: 'Slightly brighter and tighter than sleepy lo-fi—keeps momentum up during afternoon sessions.',
    artistAnchors: ['Alfa Mist', 'Yussef Dayes', 'Tom Misch (Beat Tape)', 'Kiefer'],
    playlistKeywords: ['chillhop jazz instrumental', 'beats to code to', 'modern jazz guitar grooves'],
    sessionArc: [
      { phase: 'Warm Up', duration: '0–10 min', cue: 'Laid-back guitar chords and swung hi-hats' },
      { phase: 'Flow State', duration: '10–50 min', cue: 'Crisp 90 BPM jazz-inflected beats with subtle horn fills' },
      { phase: 'Coast', duration: '50–65 min', cue: 'Stripped-back bass and keyboard outro grooves' },
    ],
    activityAffinities: ['studying', 'deep-work', 'cooking'],
  },
  {
    id: 'minimal-electronica',
    name: 'Minimal Electronica & Textured Microhouse',
    tempoCategory: 'Instrumental Pulse',
    bpmMin: 98,
    bpmMax: 118,
    idealEnergy: 5,
    vocalFit: 0,
    vocalSummary: 'Instrumental Only',
    instrumentation: 'Analog arpeggiators, crisp click-percussion, deep warm kick, evolving pads',
    textureNote: 'Hypnotic rhythmic precision engineered for uninterrupted coding, design, and spreadsheet sprints.',
    artistAnchors: ['Four Tet', 'Floating Points', 'Tycho', 'Rival Consoles'],
    playlistKeywords: ['minimal focus electronica', 'deep work analog synth', 'coding flow instrumental'],
    sessionArc: [
      { phase: 'Lock In', duration: '0–12 min', cue: 'Gradual synth pulse establishing a 104 BPM cadence' },
      { phase: 'Deep Sprint', duration: '12–55 min', cue: 'Steady hypnotic percussion with subtle harmonic shifts' },
      { phase: 'Decompress', duration: '55–70 min', cue: 'Melodic analog pads dropping percussion out' },
    ],
    activityAffinities: ['deep-work', 'studying'],
  },
  {
    id: 'post-rock',
    name: 'Cinematic Post-Rock Instrumentals',
    tempoCategory: 'Instrumental Build',
    bpmMin: 90,
    bpmMax: 116,
    idealEnergy: 6,
    vocalFit: 0,
    vocalSummary: 'Instrumental Only',
    instrumentation: 'Delay-drenched guitars, live acoustic drums, glockenspiel, swelling bass',
    textureNote: 'Long narrative crescendos give intense analytical work or creative drafting emotional lift.',
    artistAnchors: ['Explosions in the Sky', 'Mogwai', 'This Will Destroy You', 'Caspian'],
    playlistKeywords: ['instrumental post-rock focus', 'cinematic guitar builds', 'epic study instrumentals'],
    sessionArc: [
      { phase: 'Spark', duration: '0–15 min', cue: 'Clean shimmering guitar arpeggios setting pace' },
      { phase: 'Peak Output', duration: '15–45 min', cue: 'Driving drum builds and layered wall-of-sound riffs' },
      { phase: 'Resolve', duration: '45–60 min', cue: 'Gentle reverb trails and acoustic resolutions' },
    ],
    activityAffinities: ['deep-work', 'cleaning'],
  },
  {
    id: 'bossa-jazz',
    name: 'Bossa Nova & Warm Vinyl Jazz',
    tempoCategory: 'Mid-Tempo Groove',
    bpmMin: 92,
    bpmMax: 110,
    idealEnergy: 4,
    vocalFit: 1,
    vocalSummary: 'Light Vocals',
    instrumentation: 'Nylon-string acoustic guitar, brushed snare, warm tenor sax, whispered vocals',
    textureNote: 'Sunlit acoustic swing fills a kitchen or living room with effortless hospitality.',
    artistAnchors: ['Stan Getz & João Gilberto', 'Antônio Carlos Jobim', 'Astrud Gilberto', 'Bill Evans'],
    playlistKeywords: ['bossa nova kitchen vinyl', 'sunday afternoon jazz', 'warm acoustic cafe'],
    sessionArc: [
      { phase: 'Prep', duration: '0–15 min', cue: 'Relaxed nylon guitar and brushed percussion' },
      { phase: 'Simmer & Serve', duration: '15–45 min', cue: 'Lively samba-jazz sway with soft Portuguese hooks' },
      { phase: 'Table Talk', duration: '45–75 min', cue: 'Low-volume trio jazz piano and upright bass' },
    ],
    activityAffinities: ['cooking', 'unwinding', 'cleaning'],
  },
  {
    id: 'acoustic-folk',
    name: 'Warm Acoustic Folk & Chamber Indie',
    tempoCategory: 'Downtempo',
    bpmMin: 68,
    bpmMax: 86,
    idealEnergy: 3,
    vocalFit: 1,
    vocalSummary: 'Light Vocals',
    instrumentation: 'Fingerpicked acoustic guitar, upright bass, soft vocal harmonies, brushed kit',
    textureNote: 'Unplugged warmth and unhurried phrasing fit quiet evenings, journaling, or slow morning coffee.',
    artistAnchors: ['Nick Drake', 'Iron & Wine', 'Phoebe Bridgers', 'José González'],
    playlistKeywords: ['evening acoustic unwind', 'warm indie folk vinyl', 'quiet guitar harmonies'],
    sessionArc: [
      { phase: 'Slow Down', duration: '0–15 min', cue: 'Gentle fingerpicked guitar with sparse vocal lines' },
      { phase: 'Settle', duration: '15–40 min', cue: 'Soft harmonies and warm woody bass resonance' },
      { phase: 'Nightcap', duration: '40–55 min', cue: 'Solo acoustic instrumentals fading down' },
    ],
    activityAffinities: ['unwinding', 'cooking'],
  },
  {
    id: 'vintage-soul',
    name: 'Vintage 70s Soul & Warm Motown',
    tempoCategory: 'Mid-Tempo Groove',
    bpmMin: 96,
    bpmMax: 114,
    idealEnergy: 6,
    vocalFit: 2,
    vocalSummary: 'Full Vocals',
    instrumentation: 'Hammond B3 organ, brass stabs, pocket basslines, rich lead vocals',
    textureNote: 'Irresistible human groove and feel-good vocal warmth make cooking or tidying fly by.',
    artistAnchors: ['Bill Withers', 'Marvin Gaye', 'Stevie Wonder', 'Leon Bridges'],
    playlistKeywords: ['warm 70s soul kitchen', 'feel-good motown classics', 'sunday morning soul'],
    sessionArc: [
      { phase: 'Get Moving', duration: '0–15 min', cue: 'Mid-tempo Rhodes and pocket drums at ~100 BPM' },
      { phase: 'Full Groove', duration: '15–45 min', cue: 'Horn-driven soul anthems with infectious choruses' },
      { phase: 'Warm Finish', duration: '45–60 min', cue: 'Smooth ballad grooves to wrap up the room' },
    ],
    activityAffinities: ['cooking', 'cleaning'],
  },
  {
    id: 'nu-disco',
    name: 'Upbeat Nu-Disco & French House',
    tempoCategory: 'Upbeat',
    bpmMin: 114,
    bpmMax: 126,
    idealEnergy: 7,
    vocalFit: 2,
    vocalSummary: 'Full Vocals',
    instrumentation: 'Slap bass, filtered disco strings, funky rhythm guitar, bright vocal hooks',
    textureNote: 'Crisp four-on-the-floor energy turns vacuuming, laundry, and kitchen resets into a breeze.',
    artistAnchors: ['Parcels', 'Daft Punk', 'L’Impératrice', 'Purple Disco Machine'],
    playlistKeywords: ['upbeat nu-disco cleaning', 'french touch funk house', 'groove reset playlist'],
    sessionArc: [
      { phase: 'Kickoff', duration: '0–10 min', cue: 'Crisp rhythm guitar and disco clap intro at 116 BPM' },
      { phase: 'Power Clean', duration: '10–40 min', cue: 'Filtered funk house and sing-along choruses at 122 BPM' },
      { phase: 'Victory Lap', duration: '40–55 min', cue: 'Breezy cosmic disco grooves to finish details' },
    ],
    activityAffinities: ['cleaning', 'cooking', 'exercising'],
  },
  {
    id: 'funk-groove',
    name: 'Classic Funk & Modern Boogie',
    tempoCategory: 'Upbeat',
    bpmMin: 108,
    bpmMax: 122,
    idealEnergy: 8,
    vocalFit: 2,
    vocalSummary: 'Full Vocals',
    instrumentation: 'Clavinet, syncopated bass, punchy horn sections, call-and-response vocals',
    textureNote: 'Tight syncopated pockets inject instant physical bounce for active chores or upbeat prep.',
    artistAnchors: ['Vulfpeck', 'Earth, Wind & Fire', 'Chromeo', 'Anderson .Paak'],
    playlistKeywords: ['upbeat funk classics', 'modern boogie grooves', 'high-energy chore funk'],
    sessionArc: [
      { phase: 'Ignite', duration: '0–10 min', cue: 'Punchy basslines and crisp snare backbeats' },
      { phase: 'Full Bounce', duration: '10–40 min', cue: 'Horn-heavy funk tracks with upbeat vocal hooks' },
      { phase: 'Smooth Out', duration: '40–55 min', cue: 'Laid-back pocket grooves to cool the pace' },
    ],
    activityAffinities: ['cleaning', 'cooking'],
  },
  {
    id: 'indie-pop',
    name: 'Bright Indie Pop & Sing-Along Anthems',
    tempoCategory: 'Upbeat',
    bpmMin: 116,
    bpmMax: 132,
    idealEnergy: 7,
    vocalFit: 2,
    vocalSummary: 'Full Vocals',
    instrumentation: 'Jangly electric guitars, shimmering synths, driving drums, catchy hooks',
    textureNote: 'Sunny melodies and memorable choruses lift mood immediately during household resets or warm-ups.',
    artistAnchors: ['Phoenix', 'Two Door Cinema Club', 'Magdalena Bay', 'HAIM'],
    playlistKeywords: ['upbeat indie pop hits', 'feel-good cleaning anthems', 'bright synth-pop energy'],
    sessionArc: [
      { phase: 'Lift Off', duration: '0–10 min', cue: 'Bouncy synth-pop openers around 118 BPM' },
      { phase: 'Peak Momentum', duration: '10–40 min', cue: 'High-chorus indie anthems pushing 126 BPM' },
      { phase: 'Wrap Up', duration: '40–55 min', cue: 'Warm jangle-pop tracks easing energy down' },
    ],
    activityAffinities: ['cleaning', 'exercising'],
  },
  {
    id: 'deep-house',
    name: 'Melodic Deep House & Club Flow',
    tempoCategory: 'Steady Pulse',
    bpmMin: 118,
    bpmMax: 128,
    idealEnergy: 6,
    vocalFit: 1,
    vocalSummary: 'Light Vocals',
    instrumentation: 'Rolling sub-bass, crisp open hi-hats, warm synth stabs, chopped vocal loops',
    textureNote: 'Seamless steady-state drive ideal for endurance cardio, brisk cleaning, or high-cadence focus.',
    artistAnchors: ['Disclosure', 'Lane 8', 'Fred again..', 'Ben Böhmer'],
    playlistKeywords: ['melodic deep house flow', 'steady tempo cardio house', 'vocal chop focus mix'],
    sessionArc: [
      { phase: 'Build Pace', duration: '0–10 min', cue: 'Warm sub-bass and soft percussion at 120 BPM' },
      { phase: 'Cruise Control', duration: '10–45 min', cue: 'Locked 124 BPM groove with uplifting vocal chops' },
      { phase: 'Glide Out', duration: '45–60 min', cue: 'Atmospheric melodic breakdowns to lower heart rate' },
    ],
    activityAffinities: ['exercising', 'cleaning', 'deep-work'],
  },
  {
    id: 'synthwave-drive',
    name: 'Driving Synthwave & Analog Outrun',
    tempoCategory: 'Upbeat Drive',
    bpmMin: 120,
    bpmMax: 140,
    idealEnergy: 8,
    vocalFit: 0,
    vocalSummary: 'Instrumental Only',
    instrumentation: 'Gated snare drums, pulsing 16th-note basslines, analog brass leads',
    textureNote: 'Relentless forward drive without lyrics—ideal for late-night workouts or intense deadline sprints.',
    artistAnchors: ['Kavinsky', 'Carpenter Brut', 'Com Truise', 'Timecop1983'],
    playlistKeywords: ['driving synthwave workout', 'outrun instrumental sprint', 'high-tempo analog synth'],
    sessionArc: [
      { phase: 'Warm-Up', duration: '0–8 min', cue: 'Arpeggiated analog bassline locking in at 122 BPM' },
      { phase: 'Full Drive', duration: '8–38 min', cue: 'Punchy gated drums and soaring synth leads at 134 BPM' },
      { phase: 'Cool Down', duration: '38–48 min', cue: 'Slow neon-free retro synth pads fading down' },
    ],
    activityAffinities: ['exercising', 'deep-work'],
  },
  {
    id: 'alt-rock-drive',
    name: 'Driving Alt-Rock & Garage Anthems',
    tempoCategory: 'High-Tempo Drive',
    bpmMin: 132,
    bpmMax: 156,
    idealEnergy: 9,
    vocalFit: 2,
    vocalSummary: 'Full Vocals',
    instrumentation: 'Overdriven guitars, crashing live cymbals, snarling bass, anthemic vocals',
    textureNote: 'Raw adrenaline and explosive choruses fuel heavy lifts, hill sprints, and PR attempts.',
    artistAnchors: ['Foo Fighters', 'Queens of the Stone Age', 'Royal Blood', 'Paramore'],
    playlistKeywords: ['high-energy rock workout', 'driving garage rock gym', 'adrenaline lifting anthems'],
    sessionArc: [
      { phase: 'Ramp Up', duration: '0–8 min', cue: 'Stomping guitar riffs warming up joints at 132 BPM' },
      { phase: 'Working Sets', duration: '8–38 min', cue: 'Full-throttle anthems and heavy drops at 148 BPM' },
      { phase: 'Stretch Out', duration: '38–48 min', cue: 'Mid-tempo acoustic/alt-rock cool-down tracks' },
    ],
    activityAffinities: ['exercising'],
  },
  {
    id: 'drum-and-bass',
    name: 'Liquid & High-Tempo Drum & Bass',
    tempoCategory: 'Sprint Pace',
    bpmMin: 156,
    bpmMax: 174,
    idealEnergy: 10,
    vocalFit: 1,
    vocalSummary: 'Light Vocals',
    instrumentation: 'Fast breakbeats, rolling sub-bass, lush atmospheric pads, airy vocal hooks',
    textureNote: 'Matches high-cadence running steps (165–175 SPM) and HIIT intervals with sleek aerodynamic flow.',
    artistAnchors: ['Chase & Status', 'Sub Focus', 'Calibre', 'Hybrid Minds'],
    playlistKeywords: ['170 bpm running drum and bass', 'liquid dnb cardio', 'high-tempo HIIT mix'],
    sessionArc: [
      { phase: 'Cadence Lock', duration: '0–8 min', cue: 'Smooth liquid rollers easing stride into 165 BPM' },
      { phase: 'Interval Peak', duration: '8–35 min', cue: 'Crisp high-energy breakbeats driving 172 BPM sprints' },
      { phase: 'Heart-Rate Drop', duration: '35–45 min', cue: 'Half-time atmospheric pads for walking recovery' },
    ],
    activityAffinities: ['exercising'],
  },
];
