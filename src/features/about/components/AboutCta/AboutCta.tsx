import { CtaBanner } from '@/components/common'

/** Closing call to action for a "why hire me" page: contact first, projects second. */
export function AboutCta() {
  return (
    <CtaBanner
      id="about-cta-title"
      title={
        <>
          Let’s build something <CtaBanner.Accent>people love using.</CtaBanner.Accent>
        </>
      }
      text="Open to full-time roles and freelance projects."
    />
  )
}
