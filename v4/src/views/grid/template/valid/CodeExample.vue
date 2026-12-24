<template>
  <div>
    <CodeLight path="grid/template/valid/Demo1">
      <template #tip>
        <!--自定义单元格校验模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplateValid')">
          <div>校验提示模板，使用插槽 <ApiLink name="column" prop="valid" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
