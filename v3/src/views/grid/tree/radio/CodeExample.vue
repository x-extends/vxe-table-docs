<template>
  <div>
    <CodeLight path="grid/tree/radio/Demo1">
      <template #tip>
        <!--单选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeRadio')">
          <div>通过配置列 <ApiLink name="column" prop="type" />='radio' 在树结构场景下使用单选框选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/radio/Demo2">
      <template #tip>
        <!--单选树表格-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeRadioD21')">
          <div>单选树表格,使用 radio 方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/radio/Demo3">
      <template #tip>
        <!--两种方式同时使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeRadioD31')">
          <div>单选框和复选框两种选择方式也可以同时使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
