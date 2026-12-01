/** Per-route metadata, read by the layout via `useMatches()`. */
export interface RouteHandle {
  /** Background line pattern behind the page. Defaults to `columns`. */
  background?: 'columns' | 'squares'
}
