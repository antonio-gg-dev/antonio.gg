<template>
  <MenuSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import MenuSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/bars.svg?component'

export default defineComponent({
  components: {
    MenuSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
