<template>
  <BookSvg />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import BookSvg from '@hackernoon/pixel-icon-library/icons/SVG/solid/book-solid.svg?component'

export default defineComponent({
  components: {
    BookSvg,
  },
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins/crt';

svg {
  @include crt.icon;
}
</style>
