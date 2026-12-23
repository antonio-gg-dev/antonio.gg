<template>
  <CheckBoxSvg
    :class="{
      'check-box-icon__image': true,
      'check-box-icon__image--active': active,
    }"
  />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import CheckBoxSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/check-box.svg?component'

export default defineComponent({
  components: {
    CheckBoxSvg,
  },
  props: {
    active: {
      required: true,
      type: Boolean,
    },
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

.check-box-icon {
  $p: &;

  &__image {
    @include crt.icon;

    :deep(path) {
      fill: var(--box, currentColor);
    }

    :deep(polygon) {
      fill: var(--check, currentColor);
    }

    &:not(#{$p}__image--active) :deep(polygon) {
      @apply hidden;
    }
  }
}
</style>
