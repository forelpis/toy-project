// Emotion tag taxonomy: family > group > tag.
// Rules (see docs/decisions/emotion-taxonomy.md):
// - Tag, group and family ids are persisted. Never rename or reuse an id.
// - Labels may be edited. Retire a tag with `deprecated: true` instead of deleting it.
// - A tag may appear under several groups on purpose; it is still one tag (one id).

export const EMOTION_TAXONOMY_VERSION = 1

export type EmotionValence = 'positive' | 'negative' | 'neutral' | 'mixed'

type EmotionTagDefinition = {
  label: string
  deprecated?: boolean
}

export const EMOTION_TAGS = {
  // 두려움·불안
  worried: { label: '걱정되는' },
  bothered: { label: '신경 쓰이는' },
  concerned: { label: '염려되는' },
  heavy_hearted: { label: '마음이 무거운' },
  weighing_on_mind: { label: '마음에 걸리는' },
  anxious_waiting: { label: '애타는' },
  fretful: { label: '속 타는' },
  anxious: { label: '불안한' },
  impatient: { label: '초조한' },
  on_edge: { label: '조마조마한' },
  fidgety: { label: '안절부절못하는' },
  tense: { label: '긴장된' },
  heart_pounding: { label: '두근거리는' },
  afraid: { label: '두려운' },
  scared: { label: '무서운' },
  frightened: { label: '겁나는' },
  chilled: { label: '오싹한' },
  eerie: { label: '섬뜩한' },
  creeped_out: { label: '소름 끼치는' },
  terrified: { label: '공포스러운' },
  threatened: { label: '위협받는' },
  chased: { label: '쫓기는' },
  burdened: { label: '부담스러운' },
  suffocated: { label: '숨 막히는' },
  overstretched: { label: '힘에 부치는' },
  overwhelmed: { label: '감당하기 힘든' },
  at_a_loss: { label: '막막한' },
  no_way_forward: { label: '앞이 안 보이는' },
  unsure: { label: '확신이 없는' },
  wavering: { label: '갈팡질팡하는' },
  lost: { label: '길을 잃은' },
  shrunk: { label: '위축된' },
  unconfident: { label: '자신 없는' },
  discouraged: { label: '기죽은' },
  small: { label: '작아진' },
  intimidated: { label: '주눅 든' },

  // 슬픔
  empty_missing: { label: '허전한' },
  longing: { label: '그리운' },
  hollow: { label: '공허한' },
  absence: { label: '빈자리가 느껴지는' },
  wistful: { label: '아쉬운' },
  pitying: { label: '안타까운' },
  faint_longing: { label: '아련한' },
  nostalgic: { label: '향수에 젖은' },
  sad: { label: '슬픈' },
  down: { label: '가라앉은' },
  blue: { label: '울적한' },
  gloomy: { label: '침울한' },
  lethargic: { label: '무기력한' },
  unmotivated: { label: '의욕 없는' },
  distressed: { label: '괴로운' },
  in_agony: { label: '고통스러운' },
  struggling: { label: '힘든' },
  aching: { label: '아픈' },
  lonely: { label: '외로운' },
  forlorn: { label: '쓸쓸한' },
  isolated: { label: '고립된' },
  left_out: { label: '소외된' },
  alone: { label: '혼자인' },
  disappointed: { label: '실망스러운' },
  deflated: { label: '허탈한' },
  dispirited: { label: '맥 빠진' },
  bitter: { label: '씁쓸한' },
  let_down: { label: '기대가 꺾인' },
  despairing: { label: '절망적인' },
  hopeless: { label: '희망 없는' },
  miserable: { label: '비참한' },
  resigned: { label: '체념한' },
  want_to_give_up: { label: '포기하고 싶은' },
  futile: { label: '허무한' },
  helpless: { label: '무력한' },
  sorrowful: { label: '서러운' },
  plaintive: { label: '서글픈' },
  wretched: { label: '처량한' },
  choked_up: { label: '울컥한' },
  wronged: { label: '억울한' },
  hurt: { label: '상처받은' },
  upset: { label: '속상한' },
  hurt_by_someone: { label: '서운한' },
  slighted: { label: '섭섭한' },
  heartache: { label: '마음 아픈' },
  abandoned: { label: '버림받은' },

  // 분노
  irritated: { label: '짜증 나는' },
  grating: { label: '거슬리는' },
  snappish: { label: '신경질 나는' },
  annoyed: { label: '성가신' },
  bothersome: { label: '귀찮은' },
  teased: { label: '약 오르는' },
  displeased: { label: '언짢은' },
  angry: { label: '화난' },
  heated: { label: '열받는' },
  flaring: { label: '욱하는' },
  fuming: { label: '분통 터지는' },
  furious: { label: '격분한' },
  incredulous: { label: '어이없는' },
  resentful_vexed: { label: '분한' },
  aggrieved: { label: '원통한' },
  treated_unfairly: { label: '부당하게 느껴지는' },
  stifled: { label: '답답한' },
  resentful: { label: '원망스러운' },
  hateful: { label: '미운' },
  outraged_at_insolence: { label: '괘씸한' },
  betrayed: { label: '배신감 드는' },
  grudging: { label: '앙심을 품은' },
  spiteful: { label: '얄미운' },
  hating: { label: '증오하는' },
  frustrated: { label: '좌절한' },
  exasperated: { label: '속 터지는' },
  blocked: { label: '꽉 막힌' },
  jealous: { label: '질투 나는' },
  covetous: { label: '샘나는' },
  begrudging: { label: '시기하는' },
  envious: { label: '부러운' },
  compared: { label: '비교당하는 느낌' },

  // 수치·죄책
  shy: { label: '부끄러운' },
  embarrassed: { label: '창피한' },
  awkward_ashamed: { label: '민망한' },
  bashful: { label: '쑥스러운' },
  flushed: { label: '얼굴이 화끈거리는' },
  abashed: { label: '무안한' },
  awkward: { label: '어색한' },
  ashamed: { label: '수치스러운' },
  humiliated: { label: '굴욕적인' },
  insulted: { label: '모욕당한' },
  lost_face: { label: '체면을 구긴' },
  shabby: { label: '초라한' },
  guilty: { label: '죄책감 드는' },
  sorry: { label: '미안한' },
  self_blaming: { label: '자책하는' },
  conscience_stricken: { label: '양심에 걸리는' },
  cannot_face: { label: '면목 없는' },
  feel_inferior: { label: '내가 못나 보이는' },
  inadequate: { label: '부족하게 느껴지는' },
  left_behind: { label: '뒤처진' },
  worthless: { label: '쓸모없게 느껴지는' },
  regretful: { label: '후회스러운' },
  rueful: { label: '한스러운' },
  wish_to_undo: { label: '돌이키고 싶은' },
  lingering_attachment: { label: '미련 남는' },

  // 혐오
  dislike: { label: '싫은' },
  unpleasant: { label: '불쾌한' },
  uneasy: { label: '거북한' },
  reluctant: { label: '꺼려지는' },
  put_off: { label: '정떨어지는' },
  disgusted: { label: '역겨운' },
  nauseated: { label: '메스꺼운' },
  shuddering: { label: '진저리 나는' },
  pathetic: { label: '한심한' },
  contemptuous: { label: '경멸스러운' },
  belittling: { label: '하찮게 느껴지는' },
  disillusioned: { label: '환멸 느끼는' },
  sick_of: { label: '지긋지긋한' },
  fed_up: { label: '신물 나는' },
  cynical: { label: '냉소가 드는' },
  tired_of: { label: '질리는' },
  weary_of: { label: '지겨운' },
  jaded: { label: '싫증 나는' },

  // 놀람
  shocked: { label: '충격받은' },
  flustered: { label: '당황한' },
  stunned: { label: '어안이 벙벙한' },
  frozen: { label: '얼어붙은' },
  blank: { label: '멍한' },
  absurd: { label: '황당한' },
  surprised: { label: '놀란' },
  unexpected: { label: '뜻밖인' },
  puzzled: { label: '어리둥절한' },
  fascinated: { label: '신기한' },
  impressed: { label: '감탄한' },
  marveling: { label: '경이로운' },
  awestruck: { label: '압도된' },
  heart_full: { label: '가슴 벅찬' },
  in_awe: { label: '경외감 드는' },
  deeply_moved: { label: '감격한' },
  enraptured: { label: '황홀한' },

  // 기쁨
  happy: { label: '행복한' },
  glad: { label: '기쁜' },
  joyful: { label: '즐거운' },
  excited: { label: '신나는' },
  elated: { label: '들뜬' },
  pleased_to_see: { label: '반가운' },
  satisfied: { label: '만족스러운' },
  proud_of_work: { label: '뿌듯한' },
  gratified: { label: '흐뭇한' },
  rewarded: { label: '보람찬' },
  accomplished: { label: '성취감 드는' },
  self_assured: { label: '당당한' },
  proud: { label: '자랑스러운' },
  energized: { label: '힘이 나는' },
  capable: { label: '해낼 수 있을 것 같은' },
  confident: { label: '자신감 있는' },
  clear_conscience: { label: '떳떳한' },
  fluttering: { label: '설레는' },
  looking_forward: { label: '기대되는' },
  hopeful: { label: '희망찬' },
  motivated: { label: '의욕이 넘치는' },
  fun: { label: '재미있는' },
  cheerful: { label: '유쾌한' },
  interested: { label: '흥미로운' },
  curious: { label: '호기심이 생기는' },
  amused: { label: '웃긴' },
  wondering: { label: '궁금한' },
  unburdened: { label: '후련한' },
  lighthearted: { label: '홀가분한' },
  vindicated: { label: '속 시원한' },
  free: { label: '자유로운' },
  refreshed: { label: '개운한' },
  triumphant: { label: '통쾌한' },
  fresh: { label: '상쾌한' },

  // 사랑·연결
  adoring: { label: '사랑스러운' },
  cherishing: { label: '아끼는' },
  tender: { label: '다정한' },
  warm: { label: '따뜻한' },
  poignant_affection: { label: '애틋한' },
  fond: { label: '호감 가는' },
  smitten: { label: '반한' },
  drawn: { label: '끌리는' },
  missing_someone: { label: '보고 싶은' },
  yearning: { label: '간절한' },
  thankful: { label: '고마운' },
  grateful: { label: '감사한' },
  touched: { label: '감동받은' },
  moved: { label: '뭉클한' },
  close: { label: '가까운' },
  in_sync: { label: '통하는' },
  understood: { label: '이해받는' },
  belonging: { label: '소속된' },
  supported: { label: '든든한' },
  homely: { label: '정겨운' },
  pity: { label: '안쓰러운' },
  poignant: { label: '짠한' },
  sympathetic: { label: '측은한' },
  caring: { label: '마음이 쓰이는' },
  empathetic: { label: '공감되는' },
  trusting: { label: '믿음이 가는' },
  admiring: { label: '존경하는' },
  recognized: { label: '인정받는' },
  respected: { label: '존중받는' },

  // 평온
  comfortable: { label: '편안한' },
  calm: { label: '차분한' },
  relaxed: { label: '느긋한' },
  at_leisure: { label: '여유로운' },
  stable: { label: '안정된' },
  relieved: { label: '안도하는' },
  fortunate: { label: '다행인' },
  catching_breath: { label: '한숨 돌린' },
  reassured: { label: '마음이 놓이는' },
  composed: { label: '담담한' },
  accepting: { label: '받아들인' },
  letting_go: { label: '내려놓은' },
  detached: { label: '초연한' },
  okay: { label: '괜찮은' },
  peaceful: { label: '평화로운' },
  serene: { label: '고요한' },
  fulfilled: { label: '충만한' },
  whole: { label: '온전한' },

  // 지침·복합
  exhausted: { label: '지친' },
  tired: { label: '피곤한' },
  worn_out: { label: '녹초가 된' },
  burnt_out: { label: '번아웃된' },
  drained: { label: '기진맥진한' },
  indifferent: { label: '무덤덤한' },
  feel_nothing: { label: '아무 느낌 없는' },
  empty: { label: '텅 빈' },
  numb: { label: '마비된' },
  bored: { label: '지루한' },
  dull: { label: '따분한' },
  idle: { label: '심심한' },
  ennui: { label: '권태로운' },
  listless: { label: '무료한' },
  confused: { label: '혼란스러운' },
  complicated: { label: '복잡한' },
  overthinking: { label: '생각이 많은' },
  mind_full: { label: '머리가 꽉 찬' },
  scattered: { label: '정리가 안 되는' },
  unsettled: { label: '심란한' },
  bittersweet: { label: '시원섭섭한' },
  restless_mood: { label: '싱숭생숭한' },
  conflicted: { label: '착잡한' },
  mixed_feelings: { label: '만감이 교차하는' },
  subtle: { label: '미묘한' },
} as const satisfies Record<string, EmotionTagDefinition>

export type EmotionTagId = keyof typeof EMOTION_TAGS

export type EmotionGroup = {
  id: string
  label: string
  valence: EmotionValence
  tags: readonly EmotionTagId[]
}

export type EmotionFamily = {
  id: string
  label: string
  groups: readonly EmotionGroup[]
}

export const EMOTION_FAMILIES: readonly EmotionFamily[] = [
  {
    id: 'fear',
    label: '두려움·불안',
    groups: [
      {
        id: 'fear.worry',
        label: '걱정',
        valence: 'negative',
        tags: ['worried', 'bothered', 'concerned', 'heavy_hearted', 'weighing_on_mind', 'anxious_waiting', 'fretful'],
      },
      {
        id: 'fear.anxiety',
        label: '불안',
        valence: 'negative',
        tags: ['anxious', 'impatient', 'on_edge', 'fidgety', 'tense', 'heart_pounding'],
      },
      {
        id: 'fear.fear',
        label: '두려움',
        valence: 'negative',
        tags: ['afraid', 'scared', 'frightened', 'chilled', 'eerie', 'creeped_out', 'terrified', 'threatened'],
      },
      {
        id: 'fear.pressure',
        label: '압박감',
        valence: 'negative',
        tags: ['chased', 'burdened', 'suffocated', 'overstretched', 'overwhelmed'],
      },
      {
        id: 'fear.uncertainty',
        label: '막막함',
        valence: 'negative',
        tags: ['at_a_loss', 'no_way_forward', 'unsure', 'wavering', 'lost'],
      },
      {
        id: 'fear.timidity',
        label: '위축',
        valence: 'negative',
        tags: ['shrunk', 'unconfident', 'discouraged', 'small', 'intimidated'],
      },
    ],
  },
  {
    id: 'sadness',
    label: '슬픔',
    groups: [
      {
        id: 'sadness.loss',
        label: '상실감',
        valence: 'negative',
        tags: ['empty_missing', 'longing', 'hollow', 'absence', 'wistful', 'pitying', 'faint_longing', 'nostalgic'],
      },
      {
        id: 'sadness.gloom',
        label: '우울',
        valence: 'negative',
        tags: ['sad', 'down', 'blue', 'gloomy', 'lethargic', 'unmotivated'],
      },
      {
        id: 'sadness.suffering',
        label: '괴로움',
        valence: 'negative',
        tags: ['distressed', 'in_agony', 'struggling', 'aching'],
      },
      {
        id: 'sadness.loneliness',
        label: '외로움',
        valence: 'negative',
        tags: ['lonely', 'forlorn', 'isolated', 'left_out', 'alone'],
      },
      {
        id: 'sadness.disappointment',
        label: '실망',
        valence: 'negative',
        tags: ['disappointed', 'deflated', 'dispirited', 'bitter', 'let_down'],
      },
      {
        id: 'sadness.despair',
        label: '절망',
        valence: 'negative',
        tags: ['despairing', 'hopeless', 'miserable', 'resigned', 'want_to_give_up', 'futile', 'helpless'],
      },
      {
        id: 'sadness.sorrow',
        label: '서러움',
        valence: 'negative',
        tags: ['sorrowful', 'plaintive', 'wretched', 'choked_up', 'wronged'],
      },
      {
        id: 'sadness.hurt',
        label: '상처',
        valence: 'negative',
        tags: ['hurt', 'upset', 'hurt_by_someone', 'slighted', 'heartache', 'abandoned'],
      },
    ],
  },
  {
    id: 'anger',
    label: '분노',
    groups: [
      {
        id: 'anger.irritation',
        label: '짜증',
        valence: 'negative',
        tags: ['irritated', 'grating', 'snappish', 'annoyed', 'bothersome', 'teased', 'displeased'],
      },
      {
        id: 'anger.rage',
        label: '화',
        valence: 'negative',
        tags: ['angry', 'heated', 'flaring', 'fuming', 'furious', 'incredulous'],
      },
      {
        id: 'anger.injustice',
        label: '억울함',
        valence: 'negative',
        tags: ['wronged', 'resentful_vexed', 'aggrieved', 'treated_unfairly', 'stifled'],
      },
      {
        id: 'anger.resentment',
        label: '원망',
        valence: 'negative',
        tags: ['resentful', 'hateful', 'outraged_at_insolence', 'betrayed', 'grudging', 'spiteful', 'hating'],
      },
      {
        id: 'anger.frustration',
        label: '좌절',
        valence: 'negative',
        tags: ['frustrated', 'exasperated', 'blocked', 'helpless', 'stifled'],
      },
      {
        id: 'anger.envy',
        label: '질투',
        valence: 'negative',
        tags: ['jealous', 'covetous', 'begrudging', 'envious', 'compared'],
      },
    ],
  },
  {
    id: 'self_conscious',
    label: '수치·죄책',
    groups: [
      {
        id: 'self_conscious.embarrassment',
        label: '부끄러움',
        valence: 'negative',
        tags: ['shy', 'embarrassed', 'awkward_ashamed', 'bashful', 'flushed', 'abashed', 'awkward'],
      },
      {
        id: 'self_conscious.shame',
        label: '수치심',
        valence: 'negative',
        tags: ['ashamed', 'humiliated', 'insulted', 'lost_face', 'shabby'],
      },
      {
        id: 'self_conscious.guilt',
        label: '죄책감',
        valence: 'negative',
        tags: ['guilty', 'sorry', 'self_blaming', 'conscience_stricken', 'cannot_face'],
      },
      {
        id: 'self_conscious.inferiority',
        label: '열등감',
        valence: 'negative',
        tags: ['feel_inferior', 'inadequate', 'left_behind', 'worthless', 'compared'],
      },
      {
        id: 'self_conscious.regret',
        label: '후회',
        valence: 'negative',
        tags: ['regretful', 'rueful', 'wish_to_undo', 'wistful', 'lingering_attachment'],
      },
    ],
  },
  {
    id: 'disgust',
    label: '혐오',
    groups: [
      {
        id: 'disgust.aversion',
        label: '거부감',
        valence: 'negative',
        tags: ['dislike', 'unpleasant', 'uneasy', 'reluctant', 'put_off'],
      },
      {
        id: 'disgust.revulsion',
        label: '역겨움',
        valence: 'negative',
        tags: ['disgusted', 'nauseated', 'shuddering'],
      },
      {
        id: 'disgust.contempt',
        label: '경멸',
        valence: 'negative',
        tags: ['pathetic', 'contemptuous', 'belittling'],
      },
      {
        id: 'disgust.disillusion',
        label: '환멸·싫증',
        valence: 'negative',
        tags: ['disillusioned', 'sick_of', 'fed_up', 'cynical', 'tired_of', 'weary_of', 'jaded'],
      },
    ],
  },
  {
    id: 'surprise',
    label: '놀람',
    groups: [
      {
        id: 'surprise.shock',
        label: '충격',
        valence: 'negative',
        tags: ['shocked', 'flustered', 'stunned', 'frozen', 'blank', 'absurd', 'incredulous'],
      },
      {
        id: 'surprise.unexpected',
        label: '의외',
        valence: 'neutral',
        tags: ['surprised', 'unexpected', 'puzzled', 'fascinated'],
      },
      {
        id: 'surprise.awe',
        label: '경이',
        valence: 'positive',
        tags: ['impressed', 'marveling', 'awestruck', 'heart_full', 'in_awe', 'deeply_moved', 'enraptured'],
      },
    ],
  },
  {
    id: 'joy',
    label: '기쁨',
    groups: [
      {
        id: 'joy.happiness',
        label: '행복',
        valence: 'positive',
        tags: ['happy', 'glad', 'joyful', 'excited', 'elated', 'pleased_to_see'],
      },
      {
        id: 'joy.satisfaction',
        label: '만족',
        valence: 'positive',
        tags: ['satisfied', 'proud_of_work', 'gratified', 'rewarded', 'accomplished'],
      },
      {
        id: 'joy.confidence',
        label: '자신감',
        valence: 'positive',
        tags: ['self_assured', 'proud', 'energized', 'capable', 'confident', 'clear_conscience'],
      },
      {
        id: 'joy.anticipation',
        label: '기대',
        valence: 'positive',
        tags: ['fluttering', 'looking_forward', 'hopeful', 'motivated', 'heart_pounding'],
      },
      {
        id: 'joy.interest',
        label: '재미·흥미',
        valence: 'positive',
        tags: ['fun', 'cheerful', 'interested', 'curious', 'amused', 'wondering'],
      },
      {
        id: 'joy.release',
        label: '해방감',
        valence: 'positive',
        tags: ['unburdened', 'lighthearted', 'vindicated', 'free', 'refreshed', 'triumphant', 'fresh'],
      },
    ],
  },
  {
    id: 'love',
    label: '사랑·연결',
    groups: [
      {
        id: 'love.affection',
        label: '애정',
        valence: 'positive',
        tags: ['adoring', 'cherishing', 'tender', 'warm', 'poignant_affection', 'fond'],
      },
      {
        id: 'love.attraction',
        label: '끌림',
        valence: 'positive',
        tags: ['smitten', 'drawn', 'missing_someone', 'yearning'],
      },
      {
        id: 'love.gratitude',
        label: '감사',
        valence: 'positive',
        tags: ['thankful', 'grateful', 'touched', 'moved'],
      },
      {
        id: 'love.intimacy',
        label: '친밀감',
        valence: 'positive',
        tags: ['close', 'in_sync', 'understood', 'belonging', 'supported', 'homely'],
      },
      {
        id: 'love.compassion',
        label: '연민',
        valence: 'mixed',
        tags: ['pity', 'poignant', 'sympathetic', 'caring', 'empathetic', 'pitying'],
      },
      {
        id: 'love.trust',
        label: '신뢰·존중',
        valence: 'positive',
        tags: ['trusting', 'admiring', 'recognized', 'respected'],
      },
    ],
  },
  {
    id: 'peace',
    label: '평온',
    groups: [
      {
        id: 'peace.stability',
        label: '안정',
        valence: 'positive',
        tags: ['comfortable', 'calm', 'relaxed', 'at_leisure', 'stable'],
      },
      {
        id: 'peace.relief',
        label: '안도',
        valence: 'positive',
        tags: ['relieved', 'fortunate', 'catching_breath', 'reassured'],
      },
      {
        id: 'peace.acceptance',
        label: '수용',
        valence: 'positive',
        tags: ['composed', 'accepting', 'letting_go', 'detached', 'okay'],
      },
      {
        id: 'peace.fulfillment',
        label: '충만',
        valence: 'positive',
        tags: ['peaceful', 'serene', 'fulfilled', 'whole', 'grateful'],
      },
    ],
  },
  {
    id: 'depleted',
    label: '지침·복합',
    groups: [
      {
        id: 'depleted.fatigue',
        label: '피로',
        valence: 'negative',
        tags: ['exhausted', 'tired', 'worn_out', 'burnt_out', 'drained'],
      },
      {
        id: 'depleted.numbness',
        label: '무감각',
        valence: 'neutral',
        tags: ['indifferent', 'feel_nothing', 'empty', 'numb', 'blank'],
      },
      {
        id: 'depleted.boredom',
        label: '지루함',
        valence: 'negative',
        tags: ['bored', 'dull', 'idle', 'ennui', 'listless'],
      },
      {
        id: 'depleted.confusion',
        label: '혼란',
        valence: 'negative',
        tags: ['confused', 'complicated', 'overthinking', 'mind_full', 'scattered', 'unsettled'],
      },
      {
        id: 'depleted.ambivalence',
        label: '양가감정',
        valence: 'mixed',
        tags: ['bittersweet', 'restless_mood', 'conflicted', 'mixed_feelings', 'subtle'],
      },
    ],
  },
]

export type EmotionTagPath = {
  family: EmotionFamily
  group: EmotionGroup
}

export type EmotionTag = EmotionTagDefinition & {
  id: EmotionTagId
}

const tagDefinitions: Record<EmotionTagId, EmotionTagDefinition> = EMOTION_TAGS

export const isEmotionTagId = (value: unknown): value is EmotionTagId =>
  typeof value === 'string' && Object.hasOwn(EMOTION_TAGS, value)

export const getEmotionTag = (id: EmotionTagId): EmotionTag => ({ id, ...tagDefinitions[id] })

// Every group a tag belongs to, in taxonomy order.
export const getEmotionTagPaths = (id: EmotionTagId): EmotionTagPath[] =>
  EMOTION_FAMILIES.flatMap((family) =>
    family.groups.filter((group) => group.tags.includes(id)).map((group) => ({ family, group })),
  )

// Selectable tags whose label contains the query (whitespace-insensitive).
export const searchEmotionTags = (query: string): EmotionTag[] => {
  const needle = query.replace(/\s+/g, '')
  if (!needle) return []

  return (Object.keys(EMOTION_TAGS) as EmotionTagId[])
    .map(getEmotionTag)
    .filter((tag) => !tag.deprecated && tag.label.replace(/\s+/g, '').includes(needle))
}
