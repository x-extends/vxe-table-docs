<template>
  <div>
    <CodeLight path="table/template/header/Demo1">
      <template #tip>
        <!--自定义表头模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTemplateHeader')">
          <div>表头单元格模板，使用插槽 <ApiLink name="column" prop="header" /> 来自定义模板</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableTemplateHeaderD12')">
          <div>头部插槽用于重写列头，会覆盖默认功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/template/header/Demo2">
      <template #tip>
        <!--分组列-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTemplateHeaderD21')">
          <div>分组列头使用 <code>#header</code> 插槽自定义表头内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
