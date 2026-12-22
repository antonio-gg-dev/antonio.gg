<template>
  <ClipboardCopySvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ClipboardCopySvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/copy.svg?component'

export default defineComponent({
  components: {
    ClipboardCopySvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
