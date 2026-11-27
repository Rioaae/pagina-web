export interface ScrollChapterState {
  activeIndex: number;
  localProgress: number;
  clampedProgress: number;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Maps normalized vertical scroll progress [0..1] to a discrete chapter index
 * and continuous local progress [0..1] within that chapter.
 */
export function resolveScrollChapter(progress: number, totalChapters: number): ScrollChapterState {
  const safeCount = Math.max(1, Math.floor(totalChapters));
  const clamped = clamp01(progress);

  if (safeCount === 1) {
    return { activeIndex: 0, localProgress: clamped, clampedProgress: clamped };
  }

  const scaled = clamped * safeCount;
  const rawIndex = Math.floor(scaled);
  const activeIndex = Math.min(safeCount - 1, Math.max(0, rawIndex));
  const localProgress = activeIndex === safeCount - 1 && clamped >= 1 ? 1 : clamp01(scaled - activeIndex);

  return {
    activeIndex,
    localProgress,
    clampedProgress: clamped,
  };
}

/**
 * Computes the vertical scroll offset target to jump smoothly to a specific chapter
 * inside a tall sticky storytelling section.
 */
export function computeChapterScrollTarget(
  sectionTopPx: number,
  sectionHeightPx: number,
  viewportHeightPx: number,
  chapterIndex: number,
  totalChapters: number,
): number {
  const safeCount = Math.max(1, Math.floor(totalChapters));
  const clampedIndex = Math.max(0, Math.min(safeCount - 1, chapterIndex));
  const scrollableDistance = Math.max(0, sectionHeightPx - viewportHeightPx);
  const targetRatio = (clampedIndex + 0.15) / safeCount;
  return Math.round(sectionTopPx + scrollableDistance * clamp01(targetRatio));
}
