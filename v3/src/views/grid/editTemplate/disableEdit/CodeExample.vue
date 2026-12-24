<template>
  <div>
    <CodeLight path="grid/editTemplate/disableEdit/Demo1">
      <template #tip>
        <!--禁用编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditTemplateDisableEdit')">
          <div>通过 disabled 方式禁用控件，实现行编辑中对列的权限控制</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/editTemplate/disableEdit/Demo2">
      <template #tip>
        <!--行模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditTemplateDisableEditD21')">
          <div>行模式下在编辑插槽中通过 disabled 属性禁用控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
