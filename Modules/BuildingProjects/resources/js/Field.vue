<template>
  <div :class="{ 'bpr-wide': wide }">
    <label :for="id">{{ label }}<span v-if="required" aria-hidden="true"> *</span></label>
    <slot :id="id" :describedby="error || hint ? `${id}-help` : undefined" :invalid="error ? 'true' : undefined" />
    <p v-if="error || hint" :id="`${id}-help`" :class="error ? 'bpr-error' : 'bpr-quiet'">{{ error ? host.error(error) : hint }}</p>
  </div>
</template>

<script setup>
defineProps({
  host: { type: Object, required: true },
  label: { type: String, required: true },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  required: Boolean,
  wide: Boolean,
})
const id = `bpr-${Math.random().toString(36).slice(2)}`
</script>
