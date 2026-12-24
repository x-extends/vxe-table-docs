<template>
  <div>
    <CodeLight path="grid/layout/toolbar/Demo1">
      <template #tip>
        <!--调整工具栏位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridLayoutToolbar')">
          <div>调整分页布局位置：通过 <ApiLink name="grid" prop="layouts" /> 可以任意调整布局的顺序：表单、工具栏、表格顶部、基础表格、表格底部、分页</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
