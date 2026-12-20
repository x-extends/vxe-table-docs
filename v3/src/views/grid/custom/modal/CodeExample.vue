<template>
  <div>
    <CodeLight path="grid/custom/modal/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>通过设置 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/modal/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组列头">
          <div>分组列头，通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="immediate" /> 支持分组列拖拽排序</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>如果需要拖拽分组列，分组列头需要设置唯一的 field 字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
