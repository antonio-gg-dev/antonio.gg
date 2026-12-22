<template>
  <CloseSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import CloseSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/times-solid.svg?component'

export default defineComponent({
  components: {
    CloseSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
