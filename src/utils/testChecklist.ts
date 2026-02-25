// Test Checklist Storage and Logic

export interface TestItem {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
}

export const DEFAULT_TEST_ITEMS: TestItem[] = [
  {
    id: 'jd-required',
    label: 'JD required validation works',
    hint: 'Go to /dashboard/analyze, try to submit without JD. Button should be disabled.',
    checked: false
  },
  {
    id: 'short-jd-warning',
    label: 'Short JD warning shows for <200 chars',
    hint: 'Paste a short JD (<200 chars). Amber warning should appear.',
    checked: false
  },
  {
    id: 'skills-extraction',
    label: 'Skills extraction groups correctly',
    hint: 'Analyze a JD with various skills. Check they appear in correct categories.',
    checked: false
  },
  {
    id: 'round-mapping',
    label: 'Round mapping changes based on company + skills',
    hint: 'Try "Amazon" (Enterprise) vs unknown startup. Round count should differ.',
    checked: false
  },
  {
    id: 'score-deterministic',
    label: 'Score calculation is deterministic',
    hint: 'Analyze same JD twice. Base score should be identical.',
    checked: false
  },
  {
    id: 'skill-toggles',
    label: 'Skill toggles update score live',
    hint: 'On results page, click skill tags. Score should update immediately.',
    checked: false
  },
  {
    id: 'persist-refresh',
    label: 'Changes persist after refresh',
    hint: 'Toggle skills, refresh page, reopen from history. Changes should remain.',
    checked: false
  },
  {
    id: 'history-save-load',
    label: 'History saves and loads correctly',
    hint: 'Create analysis, check /dashboard/history. Entry should appear.',
    checked: false
  },
  {
    id: 'export-buttons',
    label: 'Export buttons copy the correct content',
    hint: 'Click Copy Plan/Checklist/Questions. Paste to verify content.',
    checked: false
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on core pages',
    hint: 'Open browser console, navigate through all pages. No red errors.',
    checked: false
  }
];

const TEST_CHECKLIST_KEY = 'placement_readiness_test_checklist';

export function getTestChecklist(): TestItem[] {
  if (typeof window === 'undefined') return DEFAULT_TEST_ITEMS;
  
  const stored = localStorage.getItem(TEST_CHECKLIST_KEY);
  if (!stored) return DEFAULT_TEST_ITEMS;
  
  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return DEFAULT_TEST_ITEMS;
    
    // Merge with defaults to ensure all items exist
    const storedMap = new Map(parsed.map((item: TestItem) => [item.id, item.checked]));
    return DEFAULT_TEST_ITEMS.map(item => ({
      ...item,
      checked: storedMap.get(item.id) || false
    }));
  } catch {
    return DEFAULT_TEST_ITEMS;
  }
}

export function toggleTestItem(id: string): void {
  const checklist = getTestChecklist();
  const item = checklist.find(i => i.id === id);
  if (item) {
    item.checked = !item.checked;
    localStorage.setItem(TEST_CHECKLIST_KEY, JSON.stringify(checklist));
  }
}

export function getCheckedCount(): number {
  return getTestChecklist().filter(item => item.checked).length;
}

export function isAllTestsPassed(): boolean {
  return getCheckedCount() === DEFAULT_TEST_ITEMS.length;
}

export function resetTestChecklist(): void {
  localStorage.removeItem(TEST_CHECKLIST_KEY);
}

export function getTestStatus(): { passed: number; total: number; allPassed: boolean } {
  const checklist = getTestChecklist();
  const passed = checklist.filter(item => item.checked).length;
  return {
    passed,
    total: DEFAULT_TEST_ITEMS.length,
    allPassed: passed === DEFAULT_TEST_ITEMS.length
  };
}
