<template>
  <div>
    <CodeLight path="grid/editRender/select/Demo1">
      <template #tip>
        <!--select 原生-下拉框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRenderSelect')">
          <div>使用原生 <code>select</code> 渲染下拉编辑框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/editRender/select/Demo2">
      <template #tip>
        <!--分组选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditRenderSelectD21')">
          <div>通过编辑渲染的 options 配置分组选项，实现分组下拉框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
