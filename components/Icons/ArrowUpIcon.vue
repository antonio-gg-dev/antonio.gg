<template>
  <ArrowUpSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ArrowUpSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/arrow-up-solid.svg?component'

export default defineComponent({
  components: {
    ArrowUpSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
