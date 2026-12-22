<template>
  <PausedSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PausedSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/pause-solid.svg?component'

export default defineComponent({
  components: {
    PausedSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
