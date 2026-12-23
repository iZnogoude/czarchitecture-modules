<template>
  <Field v-slot="f" v-bind="{ host, label, error, required, wide }">
    <select :id="f.id" :value="modelValue ?? ''" :required="required" :aria-describedby="f.describedby" :aria-invalid="f.invalid" @change="change">
      <option value="" disabled>{{ host.t('choose') }}</option>
      <option v-for="o in options" :key="o.id" :value="o.id">{{ o.label }}</option>
    </select>
  </Field>
</template>

<script setup>
import Field from './Field.vue'

const props = defineProps({
  host: { type: Object, required: true },
  label: { type: String, required: true },
  modelValue: { type: [Number, String], default: null },
  options: { type: Array, required: true },
  error: { type: String, default: '' },
  required: Boolean,
  wide: Boolean,
})
const emit = defineEmits(['update:modelValue'])

/** Hands back the id with its own type: the DOM only knows strings. */
function change(event) {
  emit('update:modelValue', props.options.find((o) => String(o.id) === event.target.value)?.id ?? null)
}
</script>
