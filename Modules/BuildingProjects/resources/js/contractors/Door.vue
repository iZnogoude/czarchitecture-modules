<template>
  <main class="bpr bpr-door">
    <section class="bpr-card bpr-pad">
      <p class="bpr-brand"><img v-if="logo" :src="logo" :alt="company"><strong v-else>{{ company }}</strong></p>
      <h1>{{ title }}</h1>
      <slot />
    </section>
  </main>
</template>

<script setup>
/** The frame of the pages shown before signing in. */
defineProps({ company: { type: String, required: true }, logo: { type: String, default: '' }, title: { type: String, required: true } })
</script>
