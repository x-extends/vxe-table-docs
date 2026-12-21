<template>
  <div>
    <CodeLight path="table/tree/checkbox/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="多选树表格">
          <div>树结构表格结合复选框实现多选，勾选父节点会自动关联子节点</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/checkbox/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="默认选">
          <div>默认选中，通过指定 <ApiLink name="table" prop="checkRowKeys" /> 设置默认选中的行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/checkbox/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="父子节点不互相关联">
          <div>通过 <ApiLink name="table" prop="checkStrictly" /> 设置父子节点不互相关联，默认不显示头部复选框，可以通过 checkbox-config={<ApiLink name="table" prop="showHeader" />} 设置允许全选/取消</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
