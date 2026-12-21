<template>
  <div>
    <CodeLight path="grid/custom/fixedMax/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="默认最大只能冻结4列">
          <div>默认最多只能冻结 4 列，超过数量将无法继续冻结</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/fixedMax/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="冻结列最大数量限制">
          <div>通过设置 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="maxFixedSize" />=0 来取消最大冻结列数量限制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
