<template>
  <div>
    <CodeLight path="table/checkbox/field/Demo1">
      <template #tip>
        <!--绑定字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCheckboxField')">
          <div>使用 <ApiLink name="table" prop="checkField" /> 属性绑定方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
