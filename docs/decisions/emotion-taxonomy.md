# 감정 태그 체계

## Decisions

- 감정 태그는 `lib/emotions/taxonomy.ts` 한 곳에서 관리합니다. 구조는 대분류(family) > 중분류(group) > 태그(tag)의 3단계이며, 현재 대분류 10개, 중분류 53개, 태그 280개입니다.
- 기록에는 태그의 라벨이 아니라 id(`worried`, `stifled` 등)를 저장합니다. 사용자가 중분류나 대분류에서 선택을 멈추면 그 id를 저장할 수 있게 합니다.
- 태그, 중분류, 대분류의 id는 한 번 배포하면 이름을 바꾸거나 다른 뜻으로 재사용하지 않습니다. 라벨(한국어 표현)은 고쳐도 됩니다.
- 태그를 없앨 때는 삭제하지 않고 `deprecated: true`로 표시합니다. 과거 기록에 남은 id가 계속 화면에 표시되어야 하기 때문입니다. `searchEmotionTags`는 deprecated 태그를 선택지에서 뺍니다.
- 같은 태그가 여러 중분류에 들어가는 것을 허용합니다(예: `답답한`은 억울함과 좌절, `멍한`은 충격과 무감각). 이때도 태그 id는 하나이므로 통계에서 두 번 집계되지 않습니다.
- 긍정/부정 같은 정서가(valence)는 중분류 단위로 붙입니다. 놀람처럼 한 대분류 안에 긍정과 부정이 섞이는 경우가 있기 때문입니다.
- 라벨은 "~한", "~는" 같은 느낌 표현으로 씁니다. 사람이나 상황을 평가하는 말(유능한, 부당한, 믿음직한)은 느낌 표현(해낼 수 있을 것 같은, 부당하게 느껴지는, 믿음이 가는)으로 바꿉니다.
- 태그를 추가하거나 고칠 때는 `bun run test lib/emotions`로 무결성 테스트(id 중복, 고아 태그, 라벨 중복)를 통과시키고, 구조를 크게 바꾸면 `EMOTION_TAXONOMY_VERSION`을 올립니다.

## Boundaries

- 감정 분류에 대한 학술적 정답을 정한 것이 아닙니다. 사용자가 자기 감정을 잘게 구분해 고르도록 돕는 앱용 어휘 목록입니다. 그래서 MECE를 따르지 않습니다.
- 피로, 무감각, 혼란, 지루함은 엄밀한 의미의 감정은 아니지만, 고민을 적는 상황에서 자주 쓰이므로 `지침·복합` 대분류에 둡니다.
- 사용자 정의 태그는 이 체계에 포함하지 않습니다. 필요해지면 별도 저장소와 별도 id 공간으로 다룹니다.
- 이 체계는 아직 DB 테이블이 아니라 코드 상수입니다. DB에서 태그 id를 검증하거나 조인해야 할 때 테이블이나 enum으로 옮기는 것을 다시 판단합니다.

## Why

감정을 잘게 구분할 줄 아는 사람일수록 불쾌한 감정을 더 잘 조절한다는 연구(Kashdan, Barrett & McKnight, 2015)가 있어서, 태그를 상세하게 두는 것 자체가 앱의 효능과 연결됩니다. 동시에 250개가 넘는 선택지는 한 화면에 보여줄 수 없으므로 트리로 단계적으로 펼칩니다.

뼈대는 Shaver et al.(1987)의 감정 원형 연구에서 나온 트리(Parrott, 2001에 재수록)를 따르고, 자의식 감정(수치, 죄책)은 Tangney의 구분에 따라 따로 떼었습니다. 평온과 자신감은 Willcox(1982)의 Feeling Wheel, 흥미·지루함·고통은 손선주 외(2012), 향수·어색함·경외·끌림 등은 Cowen & Keltner(2017)의 27범주를 참고해 보강했습니다. 한국어 표현은 박인조·민경환(2005)의 감정 단어 434개 가운데 원형성이 높은 단어(슬픈, 반가운, 안타까운, 괴로운 등)가 빠지지 않도록 대조했습니다.

id를 영어 slug로 둔 이유는 라벨의 맞춤법이나 표현을 고쳐도 저장된 기록이 깨지지 않게 하기 위해서입니다.

## Reconsider when

- 사용 데이터에서 거의 선택되지 않는 중분류나, 검색으로 자주 찾지만 목록에 없는 표현이 반복해서 확인될 때
- 서버에서 태그 id를 검증하거나 태그별 집계를 SQL로 해야 할 때(테이블 또는 enum으로 이전)
- 다국어 지원이 필요해질 때(라벨을 locale별로 분리)

## Still-rejected alternatives

- 경로 기반 id(`fear.worry.01`) — 태그를 다른 중분류로 옮기거나 여러 곳에 둘 때 id가 바뀌어 과거 기록이 깨집니다.
- 한국어 라벨을 id로 쓰는 방식 — 표현을 다듬을 때마다 데이터 마이그레이션이 필요합니다.
- 6–8개 기본 감정만 쓰는 방식(Ekman, Plutchik) — 고르기는 쉽지만 감정 세분화라는 목적에 맞지 않습니다.

## References

- Shaver, P., Schwartz, J., Kirson, D., & O'Connor, C. (1987). Emotion knowledge: Further exploration of a prototype approach. *Journal of Personality and Social Psychology, 52*(6), 1061–1086. https://doi.org/10.1037/0022-3514.52.6.1061
- Parrott, W. G. (Ed.). (2001). *Emotions in Social Psychology: Essential Readings.* Psychology Press. (Shaver et al., 1987 재수록)
- Willcox, G. (1982). The Feeling Wheel: A tool for expanding awareness of emotions and increasing spontaneity and intimacy. *Transactional Analysis Journal, 12*(4), 274–276. https://doi.org/10.1177/036215378201200411
- Plutchik, R. (1980). *Emotion: A Psychoevolutionary Synthesis.* Harper & Row.
- Ekman, P. (1992). An argument for basic emotions. *Cognition and Emotion, 6*(3–4), 169–200. https://doi.org/10.1080/02699939208411068
- Cowen, A. S., & Keltner, D. (2017). Self-report captures 27 distinct categories of emotion bridged by continuous gradients. *PNAS, 114*(38), E7900–E7909. https://doi.org/10.1073/pnas.1702247114
- Tangney, J. P., Stuewig, J., & Mashek, D. J. (2007). Moral emotions and moral behavior. *Annual Review of Psychology, 58*, 345–372. https://doi.org/10.1146/annurev.psych.56.091103.070145
- Kashdan, T. B., Barrett, L. F., & McKnight, P. E. (2015). Unpacking emotion differentiation. *Current Directions in Psychological Science, 24*(1), 10–16. https://doi.org/10.1177/0963721414550708
- 박인조, 민경환 (2005). 한국어 감정단어의 목록 작성과 차원 탐색. *한국심리학회지: 사회 및 성격, 19*(1), 109–129.
- 손선주, 박미숙, 박지은, 손진훈 (2012). 한국어 감정표현단어의 추출과 범주화. *감성과학, 15*(1), 105–120.
