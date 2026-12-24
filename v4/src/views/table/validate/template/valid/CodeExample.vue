<template>
  <div>
    <CodeLight path="table/validate/template/valid/Demo1">
      <template #tip>
        <!--自定义错误提示模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateTemplateValid')">
          <div>通过插槽自定义校验错误提示的模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
