<template>
  <VxeLayoutContainer :class="['app-container', pageName]" vertical>
    <VxeLayoutHeader>
      <PageHeader />
    </VxeLayoutHeader>
    <VxeLayoutContainer>
      <VxeLayoutAside class="layout-aside" :width="asideWidth" :collapsed="!showLeft" :scrollbar-config="scrollbarConfig">
        <PageAside :nav-config-list="navConfigList" :show-left="showLeft" />
      </VxeLayoutAside>
      <VxeLayoutContainer class="layout-content-container" vertical>
        <VxeLayoutBody class="layout-body" :class="{'is-full': isFullView}" show-backtop :backtop-config="backtopConfig">
          <template #default>
            <div class="body-view">
              <RouterView />
            </div>
            <VxeLayoutFooter v-if="showFooter && !isOfflineDocs" class="layout-footer">
              <PageFooter></PageFooter>
            </VxeLayoutFooter>
          </template>
          <template #backtop-top>
            <VxeButton status="success" icon="vxe-icon-wechat" title="企业版在线客服" circle shadow @click="wxKfEvent"></VxeButton>
          </template>
        </VxeLayoutBody>
        <div v-if="showOperBtn" class="oper-wrapper">
          <div class="oper-btn" @click="showLeft = !showLeft">
            <i :class="showLeft ? 'vxe-icon-arrow-left' : 'vxe-icon-arrow-right'"></i>
          </div>
        </div>
      </VxeLayoutContainer>
    </VxeLayoutContainer>
  </VxeLayoutContainer>
</template>

<script lang="ts" setup>
import { ref, computed, reactive, PropType, provide } from 'vue'
import { VxeLayoutBodyPropTypes } from 'vxe-pc-ui'
import { useAppStore } from '@/store/app'
import { useRoute } from 'vue-router'
import { NavVO } from '@/common/nav'
import XEUtils from 'xe-utils'
import PageHeader from '@/components/PageHeader.vue'
import PageAside from '@/components/PageAside.vue'
import PageFooter from '@/components/PageFooter.vue'

const props = defineProps({
  pluginType: {
    type: String,
    default: ''
  },
  navConfigList: {
    type: Array as PropType<NavVO[]>,
    default: () => ([])
  }
})

const route = useRoute()

const appStore = useAppStore()
const pluginBuyUrl = computed(() => appStore.pluginBuyUrl)

const isOfflineDocs = ref(import.meta.env.VITE_APP_MODE === 'offline')

const showLeft = ref(true)
const asideWidth = ref(360)

if (window.innerWidth > 2000) {
  asideWidth.value = 500
} else if (window.innerWidth > 1600) {
  asideWidth.value = 400
} else if (window.innerWidth < 1000) {
  asideWidth.value = 300
}

const backtopConfig = reactive<VxeLayoutBodyPropTypes.BacktopConfig>({
  circle: true,
  position: 'fixed'
})

const scrollbarConfig = reactive<VxeLayoutBodyPropTypes.ScrollbarConfig>({
  viewInnerClassName: 'layout-aside-inner'
})

const pageName = computed(() => {
  return route ? XEUtils.kebabCase(`${String(route.name).replace('VxeIcon', 'VxeIco')}`) : ''
})

const isFullView = computed(() => {
  return route.name === 'DocsApi'
})

const showOperBtn = computed(() => {
  return true// route.name === 'DocsApi'
})

const showFooter = computed(() => {
  return route && /\/(start|demo)\//.test(route.path)
})

const wxKfEvent = () => {
  open(`${pluginBuyUrl.value}?wx=1`)
}

provide('pluginType', props.pluginType || '')
</script>
