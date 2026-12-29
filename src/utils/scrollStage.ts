export const STAGE_TRACK_ID = 'stage-track'

/** Progress breakpoint inside the pinned Hero -> Story stage (0..1) */
export const STAGE_PROGRESS = {
  storyHold: 0.78,
} as const

export function scrollToStageProgress(progress: number) {
  const track = document.getElementById(STAGE_TRACK_ID)
  if (!track) return
  const maxScroll = Math.max(0, track.offsetHeight - window.innerHeight)
  const targetY = track.offsetTop + maxScroll * progress
  window.scrollTo({ top: targetY, behavior: 'smooth' })
}
