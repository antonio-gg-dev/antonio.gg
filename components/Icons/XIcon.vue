<template>
  <XSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import XSvg from '@hackernoon/pixel-icon-library/icons/SVG/brands/x.svg?component'

export default defineComponent({
  components: {
    XSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
