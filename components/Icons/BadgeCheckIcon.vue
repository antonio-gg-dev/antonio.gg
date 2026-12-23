<template>
  <BadgeCheckSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import BadgeCheckSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/badge-check.svg?component'

export default defineComponent({
  components: {
    BadgeCheckSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
