<template>
  <ExternalLinkSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ExternalLinkSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/external-link-solid.svg?component'

export default defineComponent({
  components: {
    ExternalLinkSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
