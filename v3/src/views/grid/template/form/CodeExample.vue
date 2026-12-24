<template>
  <div>
    <CodeLight path="grid/template/form/Demo1">
      <template #tip>
        <!--自定义表单模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplateForm')">
          <div>表单模板，使用插槽 form 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
