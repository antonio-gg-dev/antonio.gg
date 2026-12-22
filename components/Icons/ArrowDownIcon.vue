<template>
  <ArrowDownSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ArrowDownSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/arrow-down-solid.svg?component'

export default defineComponent({
  components: {
    ArrowDownSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
