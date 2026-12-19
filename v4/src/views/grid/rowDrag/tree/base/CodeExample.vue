<template>
  <div>
    <CodeLight path="grid/rowDrag/tree/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="树结构">
          <div>树结构的拖动，默认情况下可以拖拽第一级的数据</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>树拖拽功能仅支持 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 移动到指定行的上面或者下面 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
