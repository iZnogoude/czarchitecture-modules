<template>
  <Field v-slot="f" v-bind="{ host, label, error, hint, required, wide }">
    <textarea v-if="type === 'textarea'" :id="f.id" v-model="model" rows="3" :aria-describedby="f.describedby" :aria-invalid="f.invalid" />
    <input v-else :id="f.id" v-model="model" :type="type" :inputmode="inputmode" :required="required" :aria-describedby="f.describedby" :aria-invalid="f.invalid" autocomplete="off">
  </Field>
</template>

<script setup>
import { computed } from 'vue'
import Field from './Field.vue'

const props = defineProps({
  host: { type: Object, required: true },
  label: { type: String, required: true },
  modelValue: { type: String, default: '' },
  type: { type: String, default: 'text' },
  inputmode: { type: String, default: undefined },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  required: Boolean,
  wide: Boolean,
})
const emit = defineEmits(['update:modelValue'])
const model = computed({ get: () => props.modelValue ?? '', set: (value) => emit('update:modelValue', value) })
</script>
