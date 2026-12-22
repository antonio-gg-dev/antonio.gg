<template>
  <ArrowRightSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ArrowRightSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/arrow-right-solid.svg?component'

export default defineComponent({
  components: {
    ArrowRightSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
