<template>
  <div>
    <CodeLight path="grid/import/advanced/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="高级导入">
          <div>必须设置参数 <ApiLink name="grid" prop="import-config" /> 才能启用高级导入功能</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意导入是不支持分组列头和表尾数据的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
