<!-- Default layout: generous margins, content above the background field. -->
<template>
  <div class="slidev-layout stage">
    <slot />
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  height: 100%;
  padding: 52px 56px 70px;
  display: flex;
  flex-direction: column;
}
</style>
