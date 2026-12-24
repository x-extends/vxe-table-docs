<template>
  <div>
    <CodeLight path="grid/tree/checkbox/defaultCheck/Demo1">
      <template #tip>
        <!--默认选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeCheckboxDefaultCheck')">
          <div>通过指定 <ApiLink name="grid" prop="checkRowKeys" /> 设置默认选中的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
