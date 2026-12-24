<template>
  <div>
    <CodeLight path="table/checkbox/template/Demo1" title="自定义插槽模板">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCheckboxTemplate')">
          <div>使用插槽 <ApiLink name="column" prop="checkbox" /> 来自定义模板，例如换成自定义的图标并使用自带功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/checkbox/template/Demo2">
      <template #tip>
        <!--模板的同-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCheckboxTemplateD21')">
          <div>实现自定义模板的同时，又能同时保持默认勾选逻辑，例如保持禁用状态等</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
