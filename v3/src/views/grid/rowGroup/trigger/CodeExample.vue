<template>
  <div>
    <CodeLight path="grid/rowGroup/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>点击单元格触发，通过配置 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="trigger" /> 设置展开的触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="点击行触发">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="trigger" />='row' 设置点击行触发分组展开或收起</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
