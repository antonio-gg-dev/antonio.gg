<template>
  <GitHubSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import GitHubSvg from '@hackernoon/pixel-icon-library/icons/SVG/brands/github.svg?component'

export default defineComponent({
  components: {
    GitHubSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
