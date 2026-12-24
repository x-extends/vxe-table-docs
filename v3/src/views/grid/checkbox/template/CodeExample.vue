<template>
  <div>
    <CodeLight path="grid/checkbox/template/Demo1">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCheckboxTemplate')">
          <div>使用插槽 <ApiLink name="column" prop="checkbox" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/checkbox/template/Demo2">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCheckboxTemplateD21')">
          <div>实现自定义模板的同时，又能同时保持默认勾选逻辑，例如保持禁用状态等</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
