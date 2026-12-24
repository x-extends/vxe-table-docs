<template>
  <div>
    <CodeLight path="grid/checkbox/field/Demo1">
      <template #tip>
        <!--绑定字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCheckboxField')">
          <div>使用 <ApiLink name="grid" prop="checkField" /> 属性绑定方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
