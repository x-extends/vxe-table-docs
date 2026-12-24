<template>
  <div>
    <!--单元格 - 渲染器-->
    <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableDefaultApiD11')">
      <div>用于在查看表格中渲染自定义可复用的模板</div>
    </vxe-tip>

    <vxe-table
      :tree-config="{childrenField: 'list', expandAll: true}"
      :row-config="{isCurrent: true, isHover: true}"
      :column-config="{resizable: true, isCurrent: true}"
      :data="tableData">
      <vxe-column field="name" :title="$t('api.title.prop')" min-width="280" tree-node></vxe-column>
      <vxe-column field="desc" :title="$t('api.title.desc')" min-width="200"></vxe-column>
      <vxe-column field="type" :title="$t('api.title.type')" min-width="140"></vxe-column>
      <vxe-column field="enum" :title="$t('api.title.enum')" min-width="150"></vxe-column>
      <vxe-column field="defVal" :title="$t('api.title.defVal')" min-width="160"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { defaultConfigList } from '../../api/config'

export default Vue.extend({
  data () {
    const tableData = defaultConfigList

    return {
      tableData
    }
  }
})
</script>
