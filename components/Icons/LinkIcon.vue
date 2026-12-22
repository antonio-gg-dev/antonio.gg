<template>
  <LinkSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import LinkSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/link.svg?component'

export default defineComponent({
  components: {
    LinkSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
