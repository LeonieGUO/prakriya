import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookOpenText,
  Compass,
  Database,
  Feather,
  FileSpreadsheet,
  Home,
  Layers,
  ListOrdered,
  MessageCircle,
  Moon,
  RefreshCw,
  Scroll,
  ScrollText,
  Sun,
  Table2,
  Volume2,
} from 'lucide-react';
import { AnkiDeckStudioView } from './components/AnkiDeckStudioView';
import { DevanagariLabView, type DevanagariSubTab } from './components/DevanagariLabView';
import { HomePortalView, type AppView, type LessonTabKey } from './components/HomePortalView';
import { LessonWorkbenchView } from './components/LessonWorkbenchView';
import { MasterLexiconView } from './components/MasterLexiconView';
import { PillarQuickReferenceView } from './components/PillarQuickReferenceView';
import { ResourceDirectoryView } from './components/ResourceDirectoryView';
import { RoadmapAndChartsView, type ReferenceTabKey } from './components/RoadmapAndChartsView';
import {
  OldTibetanSyllabusView,
  SanskritSyllabusView,
  SpokenTibetanSyllabusView,
  TangutSyllabusView,
  TibetanSyllabusView,
  ZhPhonSyllabusView,
} from './components/SyllabusView';
import { SpokenTibetanStudioView } from './components/SpokenTibetanStudioView';
import { TangutStudioView } from './components/TangutStudioView';
import { TangutWorkbenchView, type TangutStepKey } from './components/TangutWorkbenchView';
import { TibetanLexiconView } from './components/TibetanLexiconView';
import { TibetanScriptStudioView } from './components/TibetanScriptStudioView';
import { TibetanVerbDrillView } from './components/TibetanVerbDrillView';
import { TibetanWorkbenchView, type TibetanStepKey, type TibetanSubMode } from './components/TibetanWorkbenchView';
import { ZhPhonStudioView } from './components/ZhPhonStudioView';
import { ZhPhonWorkbenchView, type ZhPhonStepKey } from './components/ZhPhonWorkbenchView';
import { TextbookReaderView } from './components/reader/TextbookReaderView';
import type { BuiltInToolLink } from './data/philology_resources';
import type { AnkiPillarId } from './utils/ankiFsrsEngine';
import {
  mergeServerLearningProgress,
  readLearningProgress,
} from './utils/learningProgress';
import { readClearedBootcampStages, writeClearedBootcampStages } from './utils/sanskritProgress';
import { fetchLocalState, saveLocalState } from './utils/stateApi';

type ThemeId = 'obsidian' | 'sepia' | 'ivory';
type ScriptMode = 'both' | 'devanagari' | 'iast';
type TibetanSection = 'studio' | 'lessons' | 'verbinator' | 'lexicon';

interface NavSnapshot {
  view: AppView;
  lessonUnitId: string;
  lessonTab: LessonTabKey;
  devanagariSubTab: DevanagariSubTab;
  devanagariStageIndex?: number;
  lexiconUnitFilter: string;
  tablesSubTab: ReferenceTabKey;
  tibetanSection: TibetanSection;
  tibetanTrack: TibetanSubMode;
  tibetanUnitId: string;
  tibetanStep?: TibetanStepKey;
  oldTibetanUnitId: string;
  oldTibetanStep?: TibetanStepKey;
  spokenUnitId: string;
  spokenStep?: TibetanStepKey;
  tangutUnitId: string;
  tangutStep?: TangutStepKey;
  zhPhonUnitId: string;
  zhPhonStep?: ZhPhonStepKey;
  ankiPillar: AnkiPillarId;
  ankiUnitId?: string;
  quickRefPillar: AnkiPillarId;
  quickRefTab: 'grammar' | 'vocab';
  readerDocId?: string;
  readerPage?: number;
}

function buildInitialNav(): NavSnapshot {
  const lp = readLearningProgress();
  const sa = lp.pillars.sanskrit;
  const boCl = lp.pillars.classical_tibetan;
  const boOt = lp.pillars.old_tibetan;
  const boLh = lp.pillars.spoken_tibetan;
  const txg = lp.pillars.tangut;
  const zhp = lp.pillars.zh_phon;

  return {
    view: 'home',
    lessonUnitId: sa?.lastUnitId || 'sa-u01',
    lessonTab: (sa?.lastStep as LessonTabKey) || 'overview',
    devanagariSubTab: 'bootcamp',
    devanagariStageIndex: undefined,
    lexiconUnitFilter: 'all',
    tablesSubTab: 'paradigms',
    tibetanSection: 'lessons',
    tibetanTrack:
      boCl?.lastTrack === 'sa_bo_bridge' || boCl?.lastTrack === 'tibetan_classical'
        ? boCl.lastTrack
        : 'tibetan_classical',
    tibetanUnitId: boCl?.lastUnitId || 'bo-cl-u01',
    tibetanStep: boCl?.lastStep as TibetanStepKey | undefined,
    oldTibetanUnitId: boOt?.lastUnitId || 'bo-ot-u01',
    oldTibetanStep: boOt?.lastStep as TibetanStepKey | undefined,
    spokenUnitId: boLh?.lastUnitId || 'bo-lh-u01',
    spokenStep: boLh?.lastStep as TibetanStepKey | undefined,
    tangutUnitId: txg?.lastUnitId || 'txg-u01',
    tangutStep: txg?.lastStep as TangutStepKey | undefined,
    zhPhonUnitId: zhp?.lastUnitId || 'zh-phon-u01',
    zhPhonStep: zhp?.lastStep as ZhPhonStepKey | undefined,
    ankiPillar: 'sanskrit',
    ankiUnitId: undefined,
    quickRefPillar: 'sanskrit',
    quickRefTab: 'grammar',
    readerDocId: undefined,
    readerPage: undefined,
  };
}

const INITIAL_NAV: NavSnapshot = buildInitialNav();

const THEME_STORAGE_KEY = 'prakriya_theme_v3';
const COMPLETED_STORAGE_KEY = 'prakriya_completed_units_v1';

function readInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'obsidian' || saved === 'sepia' || saved === 'ivory') return saved;
  } catch {
    // ignore
  }
  return 'obsidian';
}

function readInitialCompleted(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

function isSameNav(a: NavSnapshot, b: NavSnapshot): boolean {
  return (
    a.view === b.view &&
    a.lessonUnitId === b.lessonUnitId &&
    a.lessonTab === b.lessonTab &&
    a.devanagariSubTab === b.devanagariSubTab &&
    a.devanagariStageIndex === b.devanagariStageIndex &&
    a.lexiconUnitFilter === b.lexiconUnitFilter &&
    a.tablesSubTab === b.tablesSubTab &&
    a.tibetanSection === b.tibetanSection &&
    a.tibetanTrack === b.tibetanTrack &&
    a.tibetanUnitId === b.tibetanUnitId &&
    a.tibetanStep === b.tibetanStep &&
    a.oldTibetanUnitId === b.oldTibetanUnitId &&
    a.oldTibetanStep === b.oldTibetanStep &&
    a.spokenUnitId === b.spokenUnitId &&
    a.spokenStep === b.spokenStep &&
    a.tangutUnitId === b.tangutUnitId &&
    a.tangutStep === b.tangutStep &&
    a.zhPhonUnitId === b.zhPhonUnitId &&
    a.zhPhonStep === b.zhPhonStep &&
    a.ankiPillar === b.ankiPillar &&
    a.ankiUnitId === b.ankiUnitId &&
    a.quickRefPillar === b.quickRefPillar &&
    a.quickRefTab === b.quickRefTab &&
    a.readerDocId === b.readerDocId &&
    a.readerPage === b.readerPage
  );
}

export default function App() {
  const [historyState, setHistoryState] = useState<{ stack: NavSnapshot[]; index: number }>({
    stack: [INITIAL_NAV],
    index: 0,
  });
  const [theme, setTheme] = useState<ThemeId>(readInitialTheme);
  const [scriptMode, setScriptMode] = useState<ScriptMode>('both');
  const [completedUnits, setCompletedUnits] = useState<string[]>(readInitialCompleted);
  const [localServerSynced, setLocalServerSynced] = useState(false);
  const [updateInfo, setUpdateInfo] = useState<{
    currentVersion: string;
    remoteVersion: string;
    hasUpdate: boolean;
  } | null>(null);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updatingApp, setUpdatingApp] = useState(false);
  const [chandasVerse, setChandasVerse] = useState<string | undefined>(undefined);
  const [ieEntryId, setIeEntryId] = useState<string | undefined>(undefined);

  const checkForUpdates = useCallback(async () => {
    setCheckingUpdate(true);
    try {
      const resp = await fetch('./api/update-check', { headers: { Accept: 'application/json' } });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data?.ok) {
        setUpdateInfo({
          currentVersion: String(data.currentVersion || ''),
          remoteVersion: String(data.remoteVersion || ''),
          hasUpdate: Boolean(data.hasUpdate),
        });
      }
    } catch {
      // offline or static build
    } finally {
      setCheckingUpdate(false);
    }
  }, []);

  const runInAppUpdate = useCallback(async () => {
    if (updatingApp) return;
    setUpdatingApp(true);
    try {
      const resp = await fetch('./api/update', { method: 'POST' });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data?.ok) {
        setUpdatingApp(false);
        window.alert(`自動更新失敗：${data?.error || resp.statusText}`);
        return;
      }
      // Wait for restarted server to come back up, then hard reload
      const targetVer = data.version;
      for (let i = 0; i < 30; i += 1) {
        await new Promise((r) => setTimeout(r, 400));
        try {
          const h = await fetch('./api/health', { cache: 'no-store' });
          if (h.ok) {
            const hj = await h.json();
            if (!targetVer || hj?.version === targetVer || i > 5) {
              window.location.reload();
              return;
            }
          }
        } catch {
          // server still restarting
        }
      }
      window.location.reload();
    } catch {
      setUpdatingApp(false);
    }
  }, [updatingApp]);

  useEffect(() => {
    if (localServerSynced) {
      void checkForUpdates();
    }
  }, [localServerSynced, checkForUpdates]);

  const current = historyState.stack[historyState.index] || INITIAL_NAV;
  const {
    view,
    lessonUnitId,
    lessonTab,
    devanagariSubTab,
    devanagariStageIndex,
    lexiconUnitFilter,
    tablesSubTab,
    tibetanSection,
    tibetanTrack,
    tibetanUnitId,
    tibetanStep,
    oldTibetanUnitId,
    oldTibetanStep,
    spokenUnitId,
    spokenStep,
    tangutUnitId,
    tangutStep,
    zhPhonUnitId,
    zhPhonStep,
    ankiPillar,
    ankiUnitId,
    readerDocId,
  } = current;

  const canGoBack = historyState.index > 0;
  const canGoForward = historyState.index < historyState.stack.length - 1;

  const pushNav = useCallback((patch: Partial<NavSnapshot>) => {
    setHistoryState((prev) => {
      const base = prev.stack[prev.index] || INITIAL_NAV;
      const next: NavSnapshot = { ...base, ...patch };
      if (isSameNav(base, next)) return prev;
      const sliced = prev.stack.slice(0, prev.index + 1);
      sliced.push(next);
      return { stack: sliced, index: sliced.length - 1 };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setHistoryState((prev) => {
      if (prev.index <= 0) return prev;
      return { ...prev, index: prev.index - 1 };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goForward = useCallback(() => {
    setHistoryState((prev) => {
      if (prev.index >= prev.stack.length - 1) return prev;
      return { ...prev, index: prev.index + 1 };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    void fetchLocalState().then((st) => {
      if (!st) return;
      setLocalServerSynced(true);
      if (st.scriptMode === 'both' || st.scriptMode === 'devanagari' || st.scriptMode === 'iast') {
        setScriptMode(st.scriptMode);
      }
      if (Array.isArray(st.completedUnits) && st.completedUnits.length > 0) {
        setCompletedUnits((prev) => {
          const merged = Array.from(new Set([...prev, ...st.completedUnits!]));
          try {
            localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(merged));
          } catch {
            // ignore
          }
          return merged;
        });
      }
      if (Array.isArray(st.sanskritBootcampCleared) && st.sanskritBootcampCleared.length > 0) {
        const mergedBoot = Array.from(new Set([...readClearedBootcampStages(), ...st.sanskritBootcampCleared]));
        writeClearedBootcampStages(mergedBoot);
      }
      if (st.learningProgress && typeof st.learningProgress === 'object') {
        const mergedLp = mergeServerLearningProgress(st.learningProgress);
        setHistoryState((prev) => {
          if (prev.stack.length !== 1 || prev.stack[0].view !== 'home') return prev;
          const boCl = mergedLp.pillars.classical_tibetan;
          const boOt = mergedLp.pillars.old_tibetan;
          const boLh = mergedLp.pillars.spoken_tibetan;
          const sa = mergedLp.pillars.sanskrit;
          const txg = mergedLp.pillars.tangut;
          const zhp = mergedLp.pillars.zh_phon;
          const updatedHome: NavSnapshot = {
            ...prev.stack[0],
            lessonUnitId: sa?.lastUnitId || prev.stack[0].lessonUnitId,
            lessonTab: (sa?.lastStep as LessonTabKey) || prev.stack[0].lessonTab,
            tibetanTrack:
              boCl?.lastTrack === 'sa_bo_bridge' || boCl?.lastTrack === 'tibetan_classical'
                ? boCl.lastTrack
                : prev.stack[0].tibetanTrack,
            tibetanUnitId: boCl?.lastUnitId || prev.stack[0].tibetanUnitId,
            tibetanStep: (boCl?.lastStep as TibetanStepKey) || prev.stack[0].tibetanStep,
            oldTibetanUnitId: boOt?.lastUnitId || prev.stack[0].oldTibetanUnitId,
            oldTibetanStep: (boOt?.lastStep as TibetanStepKey) || prev.stack[0].oldTibetanStep,
            spokenUnitId: boLh?.lastUnitId || prev.stack[0].spokenUnitId,
            spokenStep: (boLh?.lastStep as TibetanStepKey) || prev.stack[0].spokenStep,
            tangutUnitId: txg?.lastUnitId || prev.stack[0].tangutUnitId,
            tangutStep: (txg?.lastStep as TangutStepKey) || prev.stack[0].tangutStep,
            zhPhonUnitId: zhp?.lastUnitId || prev.stack[0].zhPhonUnitId,
            zhPhonStep: (zhp?.lastStep as ZhPhonStepKey) || prev.stack[0].zhPhonStep,
          };
          return { stack: [updatedHome], index: 0 };
        });
      }
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
    if (localServerSynced) {
      void saveLocalState({ theme, scriptMode });
    }
  }, [theme, scriptMode, localServerSynced]);

  const toggleUnitCompleted = useCallback(
    (unitId: string) => {
      setCompletedUnits((prev) => {
        const next = prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId];
        try {
          localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        if (localServerSynced) {
          void saveLocalState({ completedUnits: next });
        }
        return next;
      });
    },
    [localServerSynced],
  );

  const goHome = () => pushNav({ view: 'home' });
  const openSanskritSyllabus = () => pushNav({ view: 'sa_syllabus' });
  const openSanskritLesson = (unitId: string, tab: LessonTabKey = 'overview') =>
    pushNav({ view: 'lessons', lessonUnitId: unitId, lessonTab: tab });
  const openDevanagari = (subTab: DevanagariSubTab = 'bootcamp', stageIndex?: number) =>
    pushNav({ view: 'devanagari', devanagariSubTab: subTab, devanagariStageIndex: stageIndex });
  const openLexicon = (unitId = 'all') =>
    pushNav({ view: 'lexicon', lexiconUnitFilter: unitId });
  const openTables = (subTab: ReferenceTabKey = 'paradigms') =>
    pushNav({ view: 'tables', tablesSubTab: subTab });
  const openChandas = (verse?: string) => {
    if (verse) setChandasVerse(verse);
    pushNav({ view: 'tables', tablesSubTab: 'chandas' });
  };
  const openIeComparative = (entryId?: string) => {
    if (entryId) setIeEntryId(entryId);
    pushNav({ view: 'tables', tablesSubTab: 'ie_comparative' });
  };

  const openTibetanSyllabus = () => pushNav({ view: 'bo_syllabus' });
  const openOldTibetanSyllabus = () => pushNav({ view: 'bo_ot_syllabus' });
  const openOldTibetanLesson = (unitId?: string, step?: TibetanStepKey) =>
    pushNav({
      view: 'tibetan_old',
      ...(unitId ? { oldTibetanUnitId: unitId } : {}),
      ...(step ? { oldTibetanStep: step } : { oldTibetanStep: undefined }),
    });
  const openTibetan = (
    section: TibetanSection = 'lessons',
    track?: TibetanSubMode,
    unitId?: string,
    step?: TibetanStepKey,
  ) => {
    if (track === 'tibetan_lhasa') {
      pushNav({
        view: 'tibetan_spoken',
        ...(unitId ? { spokenUnitId: unitId } : {}),
        ...(step ? { spokenStep: step } : { spokenStep: undefined }),
      });
      return;
    }
    if (track === 'tibetan_old') {
      pushNav({
        view: 'tibetan_old',
        ...(unitId ? { oldTibetanUnitId: unitId } : {}),
        ...(step ? { oldTibetanStep: step } : { oldTibetanStep: undefined }),
      });
      return;
    }
    const nextTrack: TibetanSubMode =
      section === 'verbinator'
        ? 'verbinator'
        : track
          ? track
          : tibetanTrack === 'verbinator' || tibetanTrack === 'tibetan_lhasa' || tibetanTrack === 'tibetan_old'
            ? 'tibetan_classical'
            : tibetanTrack;
    pushNav({
      view: 'tibetan',
      tibetanSection: section,
      tibetanTrack: nextTrack,
      ...(unitId ? { tibetanUnitId: unitId } : {}),
      ...(step ? { tibetanStep: step } : { tibetanStep: undefined }),
    });
  };

  const openSpokenSyllabus = () => pushNav({ view: 'bo_spoken_syllabus' });
  const openSpokenLesson = (unitId?: string, step?: TibetanStepKey) =>
    pushNav({
      view: 'tibetan_spoken',
      ...(unitId ? { spokenUnitId: unitId } : {}),
      ...(step ? { spokenStep: step } : { spokenStep: undefined }),
    });
  const openSpokenStudio = () => pushNav({ view: 'bo_spoken_studio' });
  const openTangutSyllabus = () => pushNav({ view: 'txg_syllabus' });
  const openTangutLesson = (unitId?: string, step?: TangutStepKey) =>
    pushNav({
      view: 'tangut',
      ...(unitId ? { tangutUnitId: unitId } : {}),
      ...(step ? { tangutStep: step } : { tangutStep: undefined }),
    });
  const openTangutStudio = () => pushNav({ view: 'tangut_studio' });
  const openZhPhonSyllabus = () => pushNav({ view: 'zh_phon_syllabus' });
  const openZhPhonLesson = (unitId?: string, step?: ZhPhonStepKey) =>
    pushNav({
      view: 'zh_phon',
      ...(unitId ? { zhPhonUnitId: unitId } : {}),
      ...(step ? { zhPhonStep: step } : { zhPhonStep: undefined }),
    });
  const openZhPhonStudio = () => pushNav({ view: 'zh_phon_studio' });
  const openAnkiDeck = (pillar: AnkiPillarId, unitId?: string) =>
    pushNav({ view: 'anki_deck', ankiPillar: pillar, ankiUnitId: unitId });
  const openQuickRef = (pillar: AnkiPillarId, tab: 'grammar' | 'vocab' = 'grammar') =>
    pushNav({ view: 'quick_ref', quickRefPillar: pillar, quickRefTab: tab });
  const openTibetanVerbDrill = () => pushNav({ view: 'tibetan_verb_drill' });
  const openPillarCourse = (pillar: AnkiPillarId, unitId?: string) => {
    if (pillar === 'sanskrit') {
      if (unitId) openSanskritLesson(unitId, 'overview');
      else openSanskritSyllabus();
    } else if (pillar === 'classical_tibetan') {
      if (unitId) openTibetan('lessons', unitId.startsWith('bridge-') ? 'sa_bo_bridge' : 'tibetan_classical', unitId);
      else openTibetanSyllabus();
    } else if (pillar === 'old_tibetan') {
      if (unitId) openOldTibetanLesson(unitId);
      else openOldTibetanSyllabus();
    } else if (pillar === 'spoken_tibetan') {
      if (unitId) openSpokenLesson(unitId);
      else openSpokenSyllabus();
    } else if (pillar === 'tangut') {
      if (unitId) openTangutLesson(unitId);
      else openTangutSyllabus();
    } else if (pillar === 'zh_phon') {
      if (unitId) openZhPhonLesson(unitId);
      else openZhPhonSyllabus();
    }
  };
  const openResources = () => pushNav({ view: 'resources' });
  const openReader = (docId?: string, page?: number) =>
    pushNav({
      view: 'reader',
      ...(docId !== undefined ? { readerDocId: docId } : {}),
      readerPage: page,
    });

  const handleOpenBuiltInTool = (target: BuiltInToolLink) => {
    if (target === 'translit') openDevanagari('translit');
    else if (target === 'chandas') openTables('chandas');
    else if (target === 'corpus') openTables('corpus');
    else if (target === 'ie_comparative') openTables('ie_comparative');
    else if (target === 'verbinator') openTibetan('verbinator', 'verbinator');
    else if (target === 'tibetan_lexicon') openTibetan('lexicon');
    else if (target === 'reader_columbia') openReader('online-columbia-sanskrit');
    else if (target === 'reader_ubc') openReader('online-ubc-sanskrit');
  };

  const activeSpace:
    | 'home'
    | 'reader'
    | 'sanskrit'
    | 'tibetan_classical'
    | 'tibetan_old'
    | 'tibetan_spoken'
    | 'tangut'
    | 'chinese_phonology' =
    view === 'home' || view === 'resources'
      ? 'home'
      : view === 'reader'
        ? 'reader'
        : view === 'anki_deck' || view === 'quick_ref'
          ? (view === 'quick_ref' ? current.quickRefPillar : ankiPillar) === 'zh_phon'
            ? 'chinese_phonology'
            : (view === 'quick_ref' ? current.quickRefPillar : ankiPillar) === 'tangut'
              ? 'tangut'
              : (view === 'quick_ref' ? current.quickRefPillar : ankiPillar) === 'spoken_tibetan'
                ? 'tibetan_spoken'
                : (view === 'quick_ref' ? current.quickRefPillar : ankiPillar) === 'old_tibetan'
                  ? 'tibetan_old'
                  : (view === 'quick_ref' ? current.quickRefPillar : ankiPillar) === 'classical_tibetan'
                    ? 'tibetan_classical'
                    : 'sanskrit'
          : view === 'zh_phon_syllabus' || view === 'zh_phon' || view === 'zh_phon_studio'
          ? 'chinese_phonology'
          : view === 'txg_syllabus' || view === 'tangut' || view === 'tangut_studio'
            ? 'tangut'
            : view === 'bo_spoken_syllabus' || view === 'tibetan_spoken' || view === 'bo_spoken_studio'
              ? 'tibetan_spoken'
              : view === 'bo_ot_syllabus' || view === 'tibetan_old'
                ? 'tibetan_old'
                : view === 'bo_syllabus' || view === 'tibetan' || view === 'tibetan_verb_drill'
                  ? 'tibetan_classical'
                  : 'sanskrit';

  const activeAccent =
    activeSpace === 'chinese_phonology'
      ? 'var(--phonology)'
      : activeSpace === 'tangut'
        ? 'var(--tangut)'
        : activeSpace === 'tibetan_spoken'
          ? 'var(--emerald)'
          : activeSpace === 'tibetan_old'
            ? '#a78bfa'
            : activeSpace === 'tibetan_classical'
              ? 'var(--tibetan)'
              : 'var(--accent)';

  const navItems: Array<{ id: string; label: string; icon: typeof Home; active: boolean; isTool?: boolean; onClick: () => void }> =
    activeSpace === 'home' || activeSpace === 'reader'
      ? [
          { id: 'home', label: '首頁', icon: Home, active: view === 'home', onClick: goHome },
          { id: 'sa', label: '梵語', icon: BookOpen, active: false, onClick: openSanskritSyllabus },
          { id: 'bo', label: '古典藏語', icon: Feather, active: false, onClick: openTibetanSyllabus },
          { id: 'bo_ot', label: '古藏語', icon: Scroll, active: false, onClick: openOldTibetanSyllabus },
          { id: 'bo_spoken', label: '藏語口語', icon: MessageCircle, active: false, onClick: openSpokenSyllabus },
          { id: 'txg', label: '西夏語', icon: Layers, active: false, onClick: openTangutSyllabus },
          { id: 'zh_phon', label: '漢語音韻', icon: Table2, active: false, onClick: openZhPhonSyllabus },
          { id: 'resources', label: '資源導航', icon: Compass, active: view === 'resources', isTool: true, onClick: openResources },
          { id: 'reader', label: '雲端教材知識庫', icon: BookOpenText, active: view === 'reader', isTool: true, onClick: () => openReader() },
        ]
      : activeSpace === 'chinese_phonology'
        ? [
            { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
            { id: 'zh_phon_syllabus', label: '音韻路線 (12課)', icon: ListOrdered, active: view === 'zh_phon_syllabus', onClick: openZhPhonSyllabus },
            { id: 'zh_phon_lessons', label: '1–12 音韻課堂', icon: BookOpen, active: view === 'zh_phon', onClick: () => openZhPhonLesson(zhPhonUnitId) },
            { id: 'zh_phon_studio', label: '音變推演器與 206 韻表', icon: Table2, active: view === 'zh_phon_studio', onClick: openZhPhonStudio },
            { id: 'zh_phon_qref', label: '速查表', icon: FileSpreadsheet, active: view === 'quick_ref' && current.quickRefPillar === 'zh_phon', isTool: true, onClick: () => openQuickRef('zh_phon') },
            { id: 'reader', label: '雲端教材知識庫', icon: BookOpenText, active: false, isTool: true, onClick: () => openReader() },
          ]
      : activeSpace === 'tangut'
        ? [
            { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
            { id: 'txg_syllabus', label: '西夏語路線 (12章)', icon: ListOrdered, active: view === 'txg_syllabus', onClick: openTangutSyllabus },
            { id: 'txg_lessons', label: '1–12 西夏語課堂', icon: BookOpen, active: view === 'tangut', onClick: () => openTangutLesson(tangutUnitId) },
            { id: 'txg_studio', label: '14槽位模板與動詞工坊', icon: Layers, active: view === 'tangut_studio', onClick: openTangutStudio },
            { id: 'txg_qref', label: '速查表', icon: FileSpreadsheet, active: view === 'quick_ref' && current.quickRefPillar === 'tangut', isTool: true, onClick: () => openQuickRef('tangut') },
            { id: 'reader', label: '雲端教材知識庫', icon: BookOpenText, active: false, isTool: true, onClick: () => openReader() },
          ]
      : activeSpace === 'sanskrit'
        ? [
            { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
            { id: 'sa_syllabus', label: '學習總覽', icon: ListOrdered, active: view === 'sa_syllabus', onClick: openSanskritSyllabus },
            { id: 'devanagari', label: '① 字母入門 (7)', icon: Volume2, active: view === 'devanagari', onClick: () => openDevanagari('bootcamp') },
            { id: 'lessons', label: '② 正課 (1–16)', icon: BookOpen, active: view === 'lessons', onClick: () => openSanskritLesson(lessonUnitId, 'overview') },
            { id: 'sa_qref', label: '速查表', icon: FileSpreadsheet, active: view === 'quick_ref' && current.quickRefPillar === 'sanskrit', isTool: true, onClick: () => openQuickRef('sanskrit') },
            { id: 'lexicon', label: '詞彙閃卡', icon: BookMarked, active: view === 'lexicon', isTool: true, onClick: () => openLexicon(lexiconUnitFilter) },
            { id: 'tables', label: '語法查詢', icon: Table2, active: view === 'tables', isTool: true, onClick: () => openTables('paradigms') },
            { id: 'reader', label: '雲端教材知識庫', icon: BookOpenText, active: false, isTool: true, onClick: () => openReader() },
          ]
        : activeSpace === 'tibetan_classical'
          ? [
              { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
              { id: 'bo_syllabus', label: '古典路線', icon: ListOrdered, active: view === 'bo_syllabus', onClick: openTibetanSyllabus },
              {
                id: 'bo_studio',
                label: '0. 字母書體',
                icon: Feather,
                active: view === 'tibetan' && tibetanSection === 'studio',
                onClick: () => openTibetan('studio'),
              },
              {
                id: 'bo_lessons',
                label: '1–10 古典與梵藏',
                icon: ScrollText,
                active: view === 'tibetan' && tibetanSection === 'lessons',
                onClick: () =>
                  openTibetan(
                    'lessons',
                    tibetanTrack === 'verbinator' || tibetanTrack === 'tibetan_lhasa' || tibetanTrack === 'tibetan_old'
                      ? 'tibetan_classical'
                      : tibetanTrack,
                    tibetanUnitId,
                  ),
              },
              {
                id: 'bo_qref',
                label: '速查表',
                icon: FileSpreadsheet,
                active: view === 'quick_ref' && current.quickRefPillar === 'classical_tibetan',
                isTool: true,
                onClick: () => openQuickRef('classical_tibetan'),
              },
              {
                id: 'bo_verbinator',
                label: '動詞變位表',
                icon: Database,
                active: view === 'tibetan' && tibetanSection === 'verbinator',
                isTool: true,
                onClick: () => openTibetan('verbinator', 'verbinator'),
              },
              {
                id: 'bo_verb_drill',
                label: '動詞抽卡器',
                icon: Layers,
                active: view === 'tibetan_verb_drill',
                isTool: true,
                onClick: openTibetanVerbDrill,
              },
              {
                id: 'bo_lexicon',
                label: '詞庫與詞族',
                icon: BookMarked,
                active: view === 'tibetan' && tibetanSection === 'lexicon',
                isTool: true,
                onClick: () => openTibetan('lexicon'),
              },
              { id: 'reader', label: '雲端教材知識庫', icon: BookOpenText, active: false, isTool: true, onClick: () => openReader() },
            ]
          : activeSpace === 'tibetan_old'
            ? [
                { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
                { id: 'bo_ot_syllabus', label: '古藏語路線 (20章)', icon: ListOrdered, active: view === 'bo_ot_syllabus', onClick: openOldTibetanSyllabus },
                {
                  id: 'bo_ot_lessons',
                  label: '1–20 Bialek 課堂',
                  icon: Scroll,
                  active: view === 'tibetan_old',
                  onClick: () => openOldTibetanLesson(oldTibetanUnitId),
                },
                {
                  id: 'bo_ot_qref',
                  label: '速查表',
                  icon: FileSpreadsheet,
                  active: view === 'quick_ref' && current.quickRefPillar === 'old_tibetan',
                  isTool: true,
                  onClick: () => openQuickRef('old_tibetan'),
                },
                {
                  id: 'bo_ot_studio',
                  label: '敦煌與六體書法',
                  icon: Feather,
                  active: false,
                  isTool: true,
                  onClick: () => openTibetan('studio'),
                },
                {
                  id: 'bo_ot_pdf',
                  label: 'Bialek 原書 PDF',
                  icon: BookOpenText,
                  active: false,
                  isTool: true,
                  onClick: () => openReader('book-bo-bialek-2026-old', 61),
                },
              ]
          : [
              { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
              { id: 'bo_spoken_syllabus', label: '口語路線', icon: ListOrdered, active: view === 'bo_spoken_syllabus', onClick: openSpokenSyllabus },
              {
                id: 'bo_spoken_lessons',
                label: '1–15 口語課堂',
                icon: MessageCircle,
                active: view === 'tibetan_spoken',
                onClick: () => openSpokenLesson(spokenUnitId),
              },
              {
                id: 'bo_spoken_studio',
                label: '詞卡・對話・避坑',
                icon: BookMarked,
                active: view === 'bo_spoken_studio',
                onClick: openSpokenStudio,
              },
              {
                id: 'bo_spoken_qref',
                label: '速查表',
                icon: FileSpreadsheet,
                active: view === 'quick_ref' && current.quickRefPillar === 'spoken_tibetan',
                isTool: true,
                onClick: () => openQuickRef('spoken_tibetan'),
              },
              {
                id: 'bo_studio_ref',
                label: '拼讀與字母',
                icon: Feather,
                active: false,
                isTool: true,
                onClick: () => openTibetan('studio'),
              },
              {
                id: 'bo_spoken_lexicon',
                label: '書面詞庫與詞族',
                icon: ScrollText,
                active: false,
                isTool: true,
                onClick: () => openTibetan('lexicon'),
              },
              { id: 'reader', label: '雲端教材知識庫', icon: BookOpenText, active: false, isTool: true, onClick: () => openReader() },
            ];

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Layered Obsidian Manuscript Backdrop */}
      <div className="bg-stage" aria-hidden="true">
        <div className="bg-manuscript" />
        <div className="bg-aurora" />
      </div>

      {/* macOS-Inspired Translucent Frosted Top Bar */}
      <header
        className="chrome-surface sticky top-0 z-30 border-b"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Left: Brand + Back / Forward History Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={goHome}
              className="pressable flex items-center gap-2.5 cursor-pointer bg-transparent border-0 p-0 text-left shrink-0"
            >
              <img
                src="./prakriya-icon.png?v=2"
                alt="Prakriyā"
                className="w-7 h-7 rounded-[8px] object-cover shrink-0"
                style={{
                  border: '1px solid var(--border-accent)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.32)',
                }}
              />
              <div className="leading-tight flex items-baseline gap-1.5">
                <span
                  className="apple-heading text-[15.5px] font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Prakriyā
                </span>
                <span className="devanagari-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
                  प्रक्रिया
                </span>
              </div>
            </button>

            {/* In-App Back / Forward Buttons */}
            <div
              className="inline-flex items-center gap-0.5 pl-2.5 ml-0.5 border-l"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <button
                type="button"
                onClick={goBack}
                disabled={!canGoBack}
                className="ghost-btn p-1.5 inline-flex items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                title="返回上一頁"
                aria-label="返回上一頁"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goForward}
                disabled={!canGoForward}
                className="ghost-btn p-1.5 inline-flex items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                title="前進下一頁"
                aria-label="前進下一頁"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center: Clean Apple Segmented-Feel Pill Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5 px-1.5 py-1 rounded-full"
            style={{ backgroundColor: 'var(--seg-track)', border: '1px solid var(--border-hairline)' }}
            aria-label="主導覽列"
          >
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const showToolDivider = item.isTool && idx > 0 && !navItems[idx - 1].isTool;
              return (
                <div key={item.id} className="inline-flex items-center gap-0.5">
                  {showToolDivider && (
                    <span
                      className="h-3.5 w-px mx-1.5"
                      style={{ backgroundColor: 'var(--border-strong)' }}
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    onClick={item.onClick}
                    data-active={item.active}
                    className="ghost-btn px-3 py-1 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    style={item.isTool && !item.active ? { opacity: 0.72 } : undefined}
                  >
                    <Icon
                      className="w-3.5 h-3.5"
                      style={{ color: item.active ? activeAccent : undefined }}
                    />
                    <span>{item.label}</span>
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right: In-App Update Button + Script Toggle + Theme Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            {localServerSynced && (
              updateInfo?.hasUpdate ? (
                <button
                  type="button"
                  onClick={() => void runInAppUpdate()}
                  disabled={updatingApp}
                  className="primary-cta px-2.5 py-1 text-[11.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  title={`目前 v${updateInfo.currentVersion}，點擊一鍵升級至 v${updateInfo.remoteVersion}`}
                >
                  <RefreshCw className={`w-3 h-3 ${updatingApp ? 'animate-spin' : ''}`} />
                  <span>{updatingApp ? '更新編譯中⋯' : `更新 v${updateInfo.remoteVersion}`}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void checkForUpdates()}
                  disabled={checkingUpdate}
                  className="ghost-btn p-1.5 inline-flex items-center justify-center cursor-pointer disabled:opacity-50"
                  title={
                    updateInfo?.currentVersion
                      ? `目前已是最新 v${updateInfo.currentVersion}（點擊重新檢查更新）`
                      : '檢查 GitHub 更新'
                  }
                  aria-label="檢查更新"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${checkingUpdate ? 'animate-spin' : ''}`} />
                </button>
              )
            )}

            {(activeSpace === 'home' || activeSpace === 'sanskrit') && (
              <div className="apple-segmented hidden sm:inline-flex items-center text-[11.5px]" title="切換梵語文字顯示方式">
                {(
                  [
                    { key: 'both', label: '雙顯' },
                    { key: 'devanagari', label: '天城' },
                    { key: 'iast', label: 'IAST' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setScriptMode(m.key)}
                    data-active={scriptMode === m.key}
                    className="apple-segmented-item px-2 py-0.5 font-medium cursor-pointer"
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}

            <div className="apple-segmented inline-flex items-center text-[11px]" title="切換閱讀主題（黑曜石寫本／暖色羊皮紙／象牙紙本）">
              <button
                type="button"
                onClick={() => setTheme('obsidian')}
                data-active={theme === 'obsidian'}
                className="apple-segmented-item p-1.5 cursor-pointer"
                title="黑曜石寫本（預設）"
                aria-label="黑曜石寫本主題"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme('sepia')}
                data-active={theme === 'sepia'}
                className="apple-segmented-item p-1.5 cursor-pointer"
                title="暖色羊皮紙"
                aria-label="羊皮紙主題"
              >
                <Scroll className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme('ivory')}
                data-active={theme === 'ivory'}
                className="apple-segmented-item p-1.5 cursor-pointer"
                title="象牙紙本"
                aria-label="象牙紙本主題"
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tablet / Mobile Compact Nav Row */}
        <div
          className="lg:hidden flex items-center gap-1 overflow-x-auto px-3 py-1.5 border-t"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              data-active={item.active}
              className="ghost-btn px-2.5 py-1 text-[12.5px] font-medium whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1">
        {view === 'home' && (
          <HomePortalView
            completedUnits={completedUnits}
            onOpenSanskritSyllabus={openSanskritSyllabus}
            onOpenSanskritLesson={openSanskritLesson}
            onOpenDevanagari={openDevanagari}
            onOpenLexicon={openLexicon}
            onOpenTables={openTables}
            onOpenTibetanSyllabus={openTibetanSyllabus}
            onOpenTibetan={openTibetan}
            onOpenOldTibetanSyllabus={openOldTibetanSyllabus}
            onOpenOldTibetanLesson={openOldTibetanLesson}
            onOpenSpokenSyllabus={openSpokenSyllabus}
            onOpenSpokenLesson={openSpokenLesson}
            onOpenSpokenStudio={openSpokenStudio}
            onOpenTangutSyllabus={openTangutSyllabus}
            onOpenTangutLesson={openTangutLesson}
            onOpenTangutStudio={openTangutStudio}
            onOpenZhPhonSyllabus={openZhPhonSyllabus}
            onOpenZhPhonLesson={openZhPhonLesson}
            onOpenZhPhonStudio={openZhPhonStudio}
            onOpenAnkiDeck={openAnkiDeck}
            onOpenQuickRef={openQuickRef}
            onOpenTibetanVerbDrill={openTibetanVerbDrill}
            onOpenReader={openReader}
            onOpenResources={openResources}
          />
        )}

        {view === 'quick_ref' && (
          <PillarQuickReferenceView
            pillar={current.quickRefPillar}
            initialTab={current.quickRefTab}
            onSwitchPillar={(nextPillar) => openQuickRef(nextPillar, current.quickRefTab)}
            onOpenUnit={openPillarCourse}
            onOpenAnkiDeck={openAnkiDeck}
          />
        )}

        {view === 'anki_deck' && (
          <AnkiDeckStudioView
            key={`anki-${ankiPillar}-${ankiUnitId || 'all'}`}
            pillarId={ankiPillar}
            initialUnitId={ankiUnitId || 'all'}
            onChangePillar={(nextPillar) => openAnkiDeck(nextPillar)}
            onBackHome={goHome}
            onOpenPillarCourse={openPillarCourse}
            onOpenReader={openReader}
          />
        )}

        {view === 'tibetan_verb_drill' && (
          <TibetanVerbDrillView
            onBackHome={goHome}
            onOpenClassicalSyllabus={openTibetanSyllabus}
            onOpenVerbCenter={() => openTibetan('verbinator', 'verbinator')}
          />
        )}

        {view === 'resources' && (
          <ResourceDirectoryView
            onBackHome={goHome}
            onOpenBuiltInTool={handleOpenBuiltInTool}
          />
        )}

        {view === 'reader' && (
          <TextbookReaderView
            key={`${readerDocId || 'default'}-${current.readerPage || 'auto'}`}
            initialDocId={readerDocId}
            initialPage={current.readerPage}
          />
        )}

        {view === 'sa_syllabus' && (
          <SanskritSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenSanskritLesson={openSanskritLesson}
            onOpenDevanagari={openDevanagari}
            onOpenLexicon={openLexicon}
            onOpenTables={openTables}
            onOpenAnkiDeck={openAnkiDeck}
            onOpenQuickRef={openQuickRef}
          />
        )}

        {view === 'devanagari' && (
          <DevanagariLabView
            key={`${devanagariSubTab}-${devanagariStageIndex ?? 'auto'}`}
            initialSubTab={devanagariSubTab}
            initialStageIndex={devanagariStageIndex}
            onBackToSyllabus={openSanskritSyllabus}
            onStartLesson1={() => openSanskritLesson('sa-u01', 'overview')}
          />
        )}

        {view === 'lessons' && (
          <LessonWorkbenchView
            scriptMode={scriptMode}
            initialUnitId={lessonUnitId}
            initialTab={lessonTab}
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onSelectUnit={(uid) => pushNav({ view: 'lessons', lessonUnitId: uid, lessonTab: 'overview' })}
            onBackToSyllabus={openSanskritSyllabus}
            onOpenDevanagariLab={() => openDevanagari('matrix')}
            onOpenMasterLexicon={(uid) => openLexicon(uid)}
            onOpenReferenceTables={() => openTables('paradigms')}
            onOpenSandhiLab={() => openTables('sandhi')}
            onOpenChandas={openChandas}
            onOpenCorpus={() => openTables('corpus')}
            onOpenReader={openReader}
          />
        )}

        {view === 'lexicon' && (
          <MasterLexiconView
            scriptMode={scriptMode}
            initialUnitFilter={lexiconUnitFilter}
            onOpenIeEntry={(entryId) => openIeComparative(entryId)}
          />
        )}

        {view === 'tables' && (
          <RoadmapAndChartsView
            key={tablesSubTab}
            scriptMode={scriptMode}
            initialTab={tablesSubTab}
            initialChandasVerse={chandasVerse}
            initialIeEntryId={ieEntryId}
            onJumpLexicon={(uid) => openLexicon(uid || 'all')}
            onJumpSanskritUnit={(uid) => openSanskritLesson(uid, 'overview')}
            onJumpTibetanStudio={() => openTibetan('studio')}
            onJumpTibetanUnit={(track, uid) =>
              track === 'tibetan_lhasa'
                ? openSpokenLesson(uid)
                : track === 'tibetan_old'
                  ? openOldTibetanLesson(uid)
                  : openTibetan('lessons', track, uid)
            }
          />
        )}

        {view === 'bo_syllabus' && (
          <TibetanSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenTibetan={openTibetan}
            onOpenAnkiDeck={openAnkiDeck}
            onOpenQuickRef={openQuickRef}
            onOpenTibetanVerbDrill={openTibetanVerbDrill}
          />
        )}

        {view === 'tibetan' &&
          (tibetanSection === 'studio' ? (
            <TibetanScriptStudioView
              onBackToSyllabus={openTibetanSyllabus}
              onStartClassicalLesson1={() => openTibetan('lessons', 'tibetan_classical', 'bo-cl-u01')}
              onStartSpokenLesson1={() => openSpokenLesson('bo-lh-u01')}
            />
          ) : tibetanSection === 'lexicon' ? (
            <TibetanLexiconView
              onBackToSyllabus={openTibetanSyllabus}
              onOpenSpokenStudio={openSpokenStudio}
            />
          ) : (
            <TibetanWorkbenchView
              key={`${tibetanSection}-${tibetanTrack}-${tibetanUnitId}-${tibetanStep || 'auto'}`}
              scope="classical"
              initialTrack={tibetanSection === 'verbinator' ? 'verbinator' : tibetanTrack}
              initialUnitId={tibetanUnitId}
              initialStep={tibetanStep}
              completedUnits={completedUnits}
              onToggleComplete={toggleUnitCompleted}
              onUnitChange={(uid, tr, st) =>
                setHistoryState((prev) => {
                  const stack = [...prev.stack];
                  const cur = stack[prev.index];
                  if (!cur) return prev;
                  stack[prev.index] = { ...cur, tibetanUnitId: uid, tibetanTrack: tr, tibetanStep: st };
                  return { ...prev, stack };
                })
              }
              onBackToSyllabus={openTibetanSyllabus}
              onOpenScriptStudio={() => openTibetan('studio')}
              onOpenReader={openReader}
            />
          ))}

        {view === 'bo_ot_syllabus' && (
          <OldTibetanSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenOldTibetanLesson={openOldTibetanLesson}
            onOpenScriptStudio={() => openTibetan('studio')}
            onOpenReader={openReader}
            onOpenAnkiDeck={openAnkiDeck}
            onOpenQuickRef={openQuickRef}
          />
        )}

        {view === 'tibetan_old' && (
          <TibetanWorkbenchView
            key={`old-${oldTibetanUnitId}-${oldTibetanStep || 'auto'}`}
            scope="old"
            initialTrack="tibetan_old"
            initialUnitId={oldTibetanUnitId}
            initialStep={oldTibetanStep}
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onUnitChange={(uid, _tr, st) =>
              setHistoryState((prev) => {
                const stack = [...prev.stack];
                const cur = stack[prev.index];
                if (!cur) return prev;
                stack[prev.index] = { ...cur, oldTibetanUnitId: uid, oldTibetanStep: st };
                return { ...prev, stack };
              })
            }
            onBackToSyllabus={openOldTibetanSyllabus}
            onOpenScriptStudio={() => openTibetan('studio')}
            onOpenReader={openReader}
          />
        )}

        {view === 'bo_spoken_syllabus' && (
          <SpokenTibetanSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenSpokenLesson={openSpokenLesson}
            onOpenSpokenStudio={openSpokenStudio}
            onOpenScriptStudio={() => openTibetan('studio')}
            onOpenAnkiDeck={openAnkiDeck}
            onOpenQuickRef={openQuickRef}
          />
        )}

        {view === 'bo_spoken_studio' && (
          <SpokenTibetanStudioView
            onBackToSyllabus={openSpokenSyllabus}
            onOpenSpokenLesson={openSpokenLesson}
          />
        )}

        {view === 'tibetan_spoken' && (
          <TibetanWorkbenchView
            key={`spoken-${spokenUnitId}-${spokenStep || 'auto'}`}
            scope="spoken"
            initialTrack="tibetan_lhasa"
            initialUnitId={spokenUnitId}
            initialStep={spokenStep}
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onUnitChange={(uid, _tr, st) =>
              setHistoryState((prev) => {
                const stack = [...prev.stack];
                const cur = stack[prev.index];
                if (!cur) return prev;
                stack[prev.index] = { ...cur, spokenUnitId: uid, spokenStep: st };
                return { ...prev, stack };
              })
            }
            onBackToSyllabus={openSpokenSyllabus}
            onOpenScriptStudio={() => openTibetan('studio')}
            onOpenSpokenStudio={openSpokenStudio}
            onOpenReader={openReader}
          />
        )}

        {view === 'txg_syllabus' && (
          <TangutSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenTangutLesson={openTangutLesson}
            onOpenTangutStudio={openTangutStudio}
            onOpenAnkiDeck={openAnkiDeck}
            onOpenQuickRef={openQuickRef}
          />
        )}

        {view === 'tangut' && (
          <TangutWorkbenchView
            key={`tangut-${tangutUnitId}-${tangutStep || 'auto'}`}
            initialUnitId={tangutUnitId}
            initialStep={tangutStep}
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onSelectUnit={(uid) =>
              setHistoryState((prev) => {
                const stack = [...prev.stack];
                const cur = stack[prev.index];
                if (!cur) return prev;
                stack[prev.index] = { ...cur, tangutUnitId: uid };
                return { ...prev, stack };
              })
            }
            onBackToSyllabus={openTangutSyllabus}
            onOpenStudio={openTangutStudio}
            onOpenReader={openReader}
          />
        )}

        {view === 'tangut_studio' && (
          <TangutStudioView
            onBackToSyllabus={openTangutSyllabus}
            onStartLesson={openTangutLesson}
          />
        )}

        {view === 'zh_phon_syllabus' && (
          <ZhPhonSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenZhPhonLesson={openZhPhonLesson}
            onOpenZhPhonStudio={openZhPhonStudio}
            onOpenAnkiDeck={openAnkiDeck}
            onOpenQuickRef={openQuickRef}
          />
        )}

        {view === 'zh_phon' && (
          <ZhPhonWorkbenchView
            key={`zh-phon-${zhPhonUnitId}-${zhPhonStep || 'auto'}`}
            initialUnitId={zhPhonUnitId}
            initialStep={zhPhonStep}
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onSelectUnit={(uid) =>
              setHistoryState((prev) => {
                const stack = [...prev.stack];
                const cur = stack[prev.index];
                if (!cur) return prev;
                stack[prev.index] = { ...cur, zhPhonUnitId: uid };
                return { ...prev, stack };
              })
            }
            onBackToSyllabus={openZhPhonSyllabus}
            onOpenStudio={openZhPhonStudio}
          />
        )}

        {view === 'zh_phon_studio' && (
          <ZhPhonStudioView
            onBackToSyllabus={openZhPhonSyllabus}
            onStartLesson={openZhPhonLesson}
          />
        )}
      </div>
    </div>
  );
}
