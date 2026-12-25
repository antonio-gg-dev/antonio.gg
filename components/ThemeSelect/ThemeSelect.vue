<template>
  <div class="theme-select__field">
    <SelectField
      id="theme"
      v-model="activeThemeId"
      label="Tema"
      :options="options"
    >
      <template #icon="{ value }">
        <ContrastBadge
          :level="contrastLevels[value]"
          :details="[]"
        />
      </template>
    </SelectField>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ContrastBadge from '@/components/ContrastBadge/ContrastBadge.vue'
import SelectField, { type SelectFieldOption } from '@/components/SelectField/SelectField.vue'
import { type Appearance } from '@/src/Appearance/Appearance'
import { Theme, ThemeId } from '@/src/Appearance/Theme'
import { appearanceService } from '@/src/Appearance/AppearanceService'
import { type ContrastLevel, themeContrastLevel } from '@/src/Appearance/ThemeContrast'

export default defineComponent({
  components: {
    ContrastBadge,
    SelectField,
  },

  computed: {
    appearance(): Appearance {
      return appearanceService.appearance
    },

    themes(): Theme[] {
      const themes = Theme.all()

      if (null === this.appearance.customTheme) {
        return Object.values(themes)
      }

      return [
        themes[ThemeId.Arrakis],
        themes[ThemeId.Atlantis],
        themes[ThemeId.Chocula],
        themes[ThemeId.Mambo],
        themes[ThemeId.P1Phosphor],
        this.appearance.customTheme,
        themes[ThemeId.Solaris],
        themes[ThemeId.Tres],
      ]
    },

    options(): SelectFieldOption[] {
      return this.themes.map((theme) => ({
        value: theme.id,
        label: theme.name,
      }))
    },

    contrastLevels(): Record<string, ContrastLevel> {
      return Object.fromEntries(
        this.themes.map((theme) => [
          theme.id,
          themeContrastLevel(theme),
        ]),
      )
    },

    activeThemeId: {
      get(): string {
        return this.appearance.theme.id
      },

      set(themeId: string): void {
        const theme = this.themes.find((availableTheme) => availableTheme.id.toString() === themeId)

        if (theme !== undefined) {
          appearanceService.activateTheme(theme)
        }
      },
    },
  },
})
</script>

<style lang="scss">
.theme-select {
  &__field {
    @apply my-8 max-w-md;
  }
}
</style>
