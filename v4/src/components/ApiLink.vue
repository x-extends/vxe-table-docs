<template>
  <vxe-link v-if="redirect && !hasUIDoMain" :href="`https://vxeui.com/#/${name}/api?q=${q || prop || ''}`" :content="q || prop || `vxe-${name}`"></vxe-link>
  <vxe-link v-else :router-link="{name: 'DocsApi', params: { name }, query: { pt: pluginType || '', q: q || prop || '' }}" :content="q || prop || `vxe-${name}`" />
</template>

<script lang="ts" setup>
import { computed, inject } from 'vue'

defineProps({
  name: {
    type: String,
    default: ''
  },
  q: {
    type: String,
    default: ''
  },
  prop: {
    type: String,
    default: ''
  },
  redirect: {
    type: Boolean,
    default: false
  }
})

const pluginType = inject('pluginType', '' as string)

const hasUIDoMain = computed(() => {
  return location.origin.indexOf('vxeui') > -1
})
</script>
