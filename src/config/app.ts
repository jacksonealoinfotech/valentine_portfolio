/** App-wide behaviour switches. */
export const APP_CONFIG = {
  /**
   * After the splash finishes, always land on the home screen — even if the page was
   * loaded on another route (refresh / deep link). Set to false to keep deep links.
   */
  landOnHomeAfterSplash: true,
} as const
