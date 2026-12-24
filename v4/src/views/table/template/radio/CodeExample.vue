<template>
  <div>
    <CodeLight path="table/template/radio/Demo1">
      <template #tip>
        <!--自定义单选框模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTemplateRadio')">
          <div>单选框模板，使用插槽 <ApiLink name="column" prop="radio" /> 来自定义模板，例如换成自定义的图标并使用自带功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
