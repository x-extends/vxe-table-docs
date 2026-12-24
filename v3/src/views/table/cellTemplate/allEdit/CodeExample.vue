<template>
  <div>
    <CodeLight path="table/cellTemplate/allEdit/Demo1">
      <template #tip>
        <!--实现全部单元格可编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCellTemplateAllEdit')">
          <div>通过配置实现所有单元格可编辑，适用于需要整体录入的场景</div>
        </vxe-tip>
        <!--不支持内置校验-->
        <vxe-tip status="error" :title="$t('app.compTips.tableCellTemplateAllEditD12')">
          <div>不支持内置校验，适用数据量不大的特殊场景，渲染量越大就越卡顿</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/cellTemplate/allEdit/Demo2">
      <template #tip>
        <!--虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCellTemplateAllEditD21')">
          <div>开启 <ApiLink name="table" prop="virtual-y-config" /> 虚拟滚动，适用于大数据量下的全部单元格可编辑场景</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
