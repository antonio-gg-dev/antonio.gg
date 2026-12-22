<template>
  <ArrowLeftSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ArrowLeftSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/arrow-left-solid.svg?component'

export default defineComponent({
  components: {
    ArrowLeftSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
