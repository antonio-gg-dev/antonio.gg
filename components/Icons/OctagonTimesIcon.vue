<template>
  <OctagonTimesSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import OctagonTimesSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/octagon-times.svg?component'

export default defineComponent({
  components: {
    OctagonTimesSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
