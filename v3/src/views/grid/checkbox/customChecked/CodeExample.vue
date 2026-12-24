<template>
  <div>
    <CodeLight path="grid/checkbox/customChecked/Demo1">
      <template #tip>
        <!--自定义实现复选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCheckboxCustomChecked')">
          <div>使用插槽 <ApiLink name="column" prop="checkbox" /> 来实现多列复选框，非常灵活的实现各种复杂的业务逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
