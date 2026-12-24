<template>
  <div>
    <CodeLight path="grid/form/formData/Demo1">
      <template #tip>
        <!--表单的默认值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFormFormData')">
          <div>可以 <ApiLink name="grid" prop="form-config" />.data 设置表单的默认值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
