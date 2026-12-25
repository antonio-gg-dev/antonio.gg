<template>
  <ChevronDownSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ChevronDownSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/chevron-down-solid.svg?component'

export default defineComponent({
  components: {
    ChevronDownSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
