<template>
  <CheckCircleSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import CheckCircleSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/check-circle.svg?component'

export default defineComponent({
  components: {
    CheckCircleSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
