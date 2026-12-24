<template>
  <div>
    <CodeLight path="table/tree/radio/Demo1">
      <template #tip>
        <!--单选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeRadio')">
          <div>单选树表格,使用 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="isCurrent" /> 方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/radio/Demo2">
      <template #tip>
        <!--单选树表格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeRadioD21')">
          <div>单选树表格,使用 radio 方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/radio/Demo3">
      <template #tip>
        <!--两种方式同时使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeRadioD31')">
          <div>同时使用 <code>radio</code> 列与 <code>row-config.isCurrent</code> 两种方式，并可通过 <ApiLink name="table" prop="radio-config" />.<ApiLink name="table" prop="trigger" />='row' 设置点击行选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
