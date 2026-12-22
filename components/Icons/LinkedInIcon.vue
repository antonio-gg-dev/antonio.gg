<template>
  <LinkedInSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import LinkedInSvg from '@hackernoon/pixel-icon-library/icons/SVG/brands/linkedin.svg?component'

export default defineComponent({
  components: {
    LinkedInSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
