<template>
  <PauseSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PauseSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/pause.svg?component'

export default defineComponent({
  components: {
    PauseSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
