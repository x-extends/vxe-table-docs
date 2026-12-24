<template>
  <div>
    <CodeLight path="grid/cellTemplate/allEdit/Demo1">
      <template #tip>
        <!--实现全部单元格可编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellTemplateAllEdit')">
          <div>通过配置实现所有单元格可编辑，适用于需要整体录入的场景</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCellTemplateAllEditD12')">
          <div>适用数据量不超过几千上万行或者列不超过几十上百列的场景，渲染得越多就越卡顿，具体取决于数据量</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cellTemplate/allEdit/Demo2">
      <template #tip>
        <!--虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellTemplateAllEditD21')">
          <div>开启 <ApiLink name="grid" prop="virtual-y-config" /> 虚拟滚动，适用于大数据量下的全部单元格可编辑场景</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
