<template>
  <div>
    <CodeLight path="table/tree/radio/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单选树表格">
          <div>单选树表格,使用 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="isCurrent" /> 方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/radio/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="单选树表格">
          <div>单选树表格,使用 radio 方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/radio/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="两种方式同时使用">
          <div>同时使用 <code>radio</code> 列与 <code>row-config.isCurrent</code> 两种方式，并可通过 <ApiLink name="table" prop="radio-config" />.<ApiLink name="table" prop="trigger" />='row' 设置点击行选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
