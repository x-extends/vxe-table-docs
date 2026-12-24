<template>
  <div>
    <CodeLight path="table/template/checkbox/Demo1">
      <template #tip>
        <!--自定义复选框模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTemplateCheckbox')">
          <div>复选框模板，使用插槽 <ApiLink name="column" prop="checkbox" /> 来自定义模板，例如换成自定义的图标并使用自带功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/template/checkbox/Demo2">
      <template #tip>
        <!--放弃自带功能-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTemplateCheckboxD21')">
          <div>放弃内置复选框功能，通过插槽自行实现勾选逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
