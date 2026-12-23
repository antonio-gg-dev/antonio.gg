<template>
  <ExclamationTriangleSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ExclamationTriangleSvg from '@hackernoon/pixel-icon-library/icons/SVG/regular/exclamation-triangle.svg?component'

export default defineComponent({
  components: {
    ExclamationTriangleSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
