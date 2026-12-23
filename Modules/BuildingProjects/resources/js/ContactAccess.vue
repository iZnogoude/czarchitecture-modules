<template>
  <template v-if="contact.access">
    <span class="bpr-pill" :class="`bpr-${TONES[contact.access.state]}`">{{ host.t(`access_states.${contact.access.state}`) }}</span>
    <small v-if="contact.access.state === 'active' && contact.access.last_seen_at">{{ host.t('last_seen', { date: day(contact.access.last_seen_at) }) }}</small>
    <small v-if="contact.access.state === 'invited'">{{ host.t('invited_until', { date: day(contact.access.until) }) }}</small>
  </template>
  <div v-if="!frozen" class="bpr-tools-inline">
    <button v-if="contact.access?.state === 'active' || contact.access?.state === 'invited'" type="button" class="bpr-link" :aria-label="`${host.t('cut_access')} : ${contact.name}`" @click="$emit('cut')">{{ host.t('cut_access') }}</button>
    <button v-if="contact.access?.state !== 'active' && contact.email" type="button" class="bpr-link" :aria-label="`${host.t(again ? 'invite_again' : 'give_access')} : ${contact.name}`" @click="$emit('give')">{{ host.t(again ? 'invite_again' : 'give_access') }}</button>
    <small v-if="!contact.email">{{ host.t('access_needs_email') }}</small>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatMoment } from './shared.js'

const TONES = { active: 'green', invited: 'amber', expired: 'red', cut: 'grey' }
/** Whether this contact can sign in to the contractors' portal. */
const props = defineProps({ host: { type: Object, required: true }, contact: { type: Object, required: true }, frozen: Boolean })
defineEmits(['give', 'cut'])
const again = computed(() => ['invited', 'expired'].includes(props.contact.access?.state))
const day = (iso) => formatMoment(iso, props.host.t('locale'))
</script>
