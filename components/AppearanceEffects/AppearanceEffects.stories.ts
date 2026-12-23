import AppearanceEffects from '@/components/AppearanceEffects/AppearanceEffects.vue'
import { AppearanceEffect } from '@/src/Appearance/Appearance'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { type Meta, type StoryObj } from '@storybook/vue3-vite'

export default {
  component: AppearanceEffects,
} satisfies Meta<typeof AppearanceEffects>

export const default_state: StoryObj<typeof AppearanceEffects> = {}

export const dependent_effects_disabled: StoryObj<typeof AppearanceEffects> = {
  beforeEach() {
    appearanceService.activateEffect(AppearanceEffect.Scanlines, false)
    appearanceService.activateEffect(AppearanceEffect.Aberration, false)

    return () => {
      appearanceService.activateEffect(AppearanceEffect.Scanlines, true)
      appearanceService.activateEffect(AppearanceEffect.Aberration, true)
      // The service also marks the document, which would animate the rest of the stories in Storybook.
      document.documentElement
        .getAttributeNames()
        .filter((name) => name.startsWith('data-effect-'))
        .forEach((name) => {
          document.documentElement.removeAttribute(name)
        })
    }
  },
}
