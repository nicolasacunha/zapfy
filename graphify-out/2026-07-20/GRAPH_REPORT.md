# Graph Report - zapfy-mvp  (2026-07-13)

## Corpus Check
- 141 files · ~68,490 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 577 nodes · 1361 edges · 36 communities (29 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d2605958`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_zappyState.js|zappyState.js]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_useOnboarding|useOnboarding]]
- [[_COMMUNITY_package.json|package.json]]
- [[_COMMUNITY_MissionScreen.tsx|MissionScreen.tsx]]
- [[_COMMUNITY_FounderCard.jsx|FounderCard.jsx]]
- [[_COMMUNITY_analytics.js|analytics.js]]
- [[_COMMUNITY_JourneyPath.tsx|JourneyPath.tsx]]
- [[_COMMUNITY_colors|colors]]
- [[_COMMUNITY_OnboardingScreen.jsx|OnboardingScreen.jsx]]
- [[_COMMUNITY_vercel.json|vercel.json]]
- [[_COMMUNITY_Depoimentos.jsx|Depoimentos.jsx]]
- [[_COMMUNITY_setup-piloto.sh|setup-piloto.sh]]

## God Nodes (most connected - your core abstractions)
1. `useZapfy()` - 59 edges
2. `Zappy()` - 31 edges
3. `useOnboarding()` - 25 edges
4. `colors` - 22 edges
5. `dayKey()` - 21 edges
6. `font` - 19 edges
7. `ZapfyProvider()` - 17 edges
8. `radius` - 16 edges
9. `levelFromXp()` - 13 edges
10. `hapticSuccess()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `AgeScreen()` --calls--> `useOnboarding()`  [EXTRACTED]
  onboarding-rn/src/screens/AgeScreen.tsx → onboarding-rn/src/store/OnboardingContext.tsx
- `HomeScreen()` --calls--> `useOnboarding()`  [EXTRACTED]
  onboarding-rn/src/screens/HomeScreen.tsx → onboarding-rn/src/store/OnboardingContext.tsx
- `MissionsScreen()` --calls--> `useOnboarding()`  [EXTRACTED]
  onboarding-rn/src/screens/MissionsScreen.tsx → onboarding-rn/src/store/OnboardingContext.tsx
- `NameScreen()` --calls--> `useOnboarding()`  [EXTRACTED]
  onboarding-rn/src/screens/NameScreen.tsx → onboarding-rn/src/store/OnboardingContext.tsx
- `Root()` --calls--> `track()`  [EXTRACTED]
  onboarding-rn/App.tsx → onboarding-rn/src/lib/analytics.ts

## Import Cycles
- None detected.

## Communities (36 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.06
Nodes (57): NO_TAB, ZapfyApp(), Btn(), DailyBonusModal(), OfflineBanner(), ToastAchievement(), MOOD_IMGS, SKIN_COLORS (+49 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (39): dependencies, @capacitor/cli, @capacitor/core, @capacitor/ios, html2canvas, lucide-react, react, react-dom (+31 more)

### Community 2 - "Community 2"
Cohesion: 0.09
Nodes (35): INIT, isRealChild(), loadLocalProgress(), mergeProgress(), MOCK_STATE, PERSIST_FIELDS, saveLocalProgress(), SYNC_ACTIONS (+27 more)

### Community 3 - "zappyState.js"
Cohesion: 0.22
Nodes (13): ZappyWelcomeBack(), daysBetween(), clampEnergy(), decayEnergy(), energyAfterAbsence(), moodFromEnergy(), moodMeta(), MOODS (+5 more)

### Community 4 - "Community 4"
Cohesion: 0.17
Nodes (9): COSMETICS, PRODUCTS, purchasePremium(), restorePurchases(), FOUNDER_FEATURES, PaywallScreen(), IN_GAME_ITEMS, ShopScreen() (+1 more)

### Community 6 - "Community 6"
Cohesion: 0.08
Nodes (19): App(), Button(), SIZES, VARIANTS, PhoneMock(), StickyCta(), ComoFunciona(), PASSOS (+11 more)

### Community 7 - "Community 7"
Cohesion: 0.21
Nodes (16): TabBar(), CORRECT, getCopy(), TYPE_LABEL, WRONG, allMissionsDone(), blank(), claimDailyMission() (+8 more)

### Community 8 - "Community 8"
Cohesion: 0.19
Nodes (16): createChildProfile(), exchangeInviteCode(), hashPin(), requireSupabase(), signInParent(), signOut(), signUpParent(), verifyPin() (+8 more)

### Community 9 - "Community 9"
Cohesion: 0.13
Nodes (27): reducer(), dayKey(), isYesterday(), nextStreak(), now, today, twoDaysAgo, yesterday (+19 more)

### Community 10 - "Community 10"
Cohesion: 0.14
Nodes (13): Company, Company_FE, CompanyType, CreateChildPayload, CreateChildResult, ExchangeInvitePayload, ExchangeInviteResult, League (+5 more)

### Community 11 - "Community 11"
Cohesion: 0.12
Nodes (19): Props, styles, Props, styles, ScreenProps, AGES, AgeScreen(), styles (+11 more)

### Community 12 - "Community 12"
Cohesion: 0.09
Nodes (29): formatRegen(), Header(), statLabel, Hearts(), pickChestReward(), REWARDS, TreasureChest(), XPBar() (+21 more)

### Community 13 - "Community 13"
Cohesion: 0.10
Nodes (22): Root(), Route, styles, Props, styles, Tab, TABS, Mission (+14 more)

### Community 21 - "useOnboarding"
Cohesion: 0.15
Nodes (16): BusinessScreen(), CATEGORY_LABEL, Props, styles, CategoryScreen(), Option, OPTIONS, styles (+8 more)

### Community 22 - "package.json"
Cohesion: 0.11
Nodes (18): dependencies, lucide-react, react, react-dom, devDependencies, autoprefixer, postcss, tailwindcss (+10 more)

### Community 23 - "MissionScreen.tsx"
Cohesion: 0.16
Nodes (14): exportEvents(), track(), MissionScreen(), Props, styles, ParentReportScreen(), Props, styles (+6 more)

### Community 24 - "FounderCard.jsx"
Cohesion: 0.25
Nodes (5): FounderCard(), FounderCardVisual(), nameSize(), PALETTES, STARS

### Community 25 - "analytics.js"
Cohesion: 0.38
Nodes (4): App(), Analytics, initAnalytics(), loadScript()

### Community 26 - "JourneyPath.tsx"
Cohesion: 0.18
Nodes (7): JourneyModule, Props, styles, X_PATTERN, ART, Props, ZappyPose

### Community 27 - "colors"
Cohesion: 0.25
Nodes (7): ProgressBar(), styles, SCREENS, styles, ReadyScreen(), styles, colors

### Community 28 - "OnboardingScreen.jsx"
Cohesion: 0.33
Nodes (5): BEATS, HERO, IntroSequence(), OnboardingScreen(), SLIDES

### Community 29 - "vercel.json"
Cohesion: 0.33
Nodes (5): buildCommand, framework, headers, outputDirectory, rewrites

## Knowledge Gaps
- **184 isolated node(s):** `config`, `name`, `private`, `version`, `type` (+179 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useZapfy()` connect `Community 0` to `Community 2`, `zappyState.js`, `Community 4`, `Community 7`, `Community 8`, `Community 9`, `Community 12`, `OnboardingScreen.jsx`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Why does `Zappy()` connect `Community 0` to `zappyState.js`, `Community 4`, `Community 8`, `Community 9`, `Community 12`, `FounderCard.jsx`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Why does `dayKey()` connect `Community 9` to `Community 0`, `Community 2`, `zappyState.js`, `Community 7`, `Community 12`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **What connects `config`, `name`, `private` to the rest of the system?**
  _187 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.0636193531141406 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.09291521486643438 - nodes in this community are weakly interconnected._