<template>
  <div>
    <CodeLight path="grid/radio/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单元格触发">
          <div>单元格触发，通过 <ApiLink name="grid" prop="radio-config" />.<ApiLink name="grid" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/radio/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="行点击触发">
          <div>通过设置 <ApiLink name="grid" prop="radio-config" />.<ApiLink name="grid" prop="trigger" />='row' 点击行触发选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
