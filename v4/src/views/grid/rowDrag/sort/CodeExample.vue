<template>
  <div>
    <CodeLight path="grid/rowDrag/sort/Demo1" preview-path="/resource/docsImg/table_row_drag_sort.gif">
      <template #tip>
        <vxe-tip status="primary" title="行拖拽">
          <div>通过 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="drag" /> 和列设置 <ApiLink name="column" prop="drag-sort" /> 启用行拖拽排序功能</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>拖拽排序表格数据是不会改变数据源的，如果需要改变数据可以放弃内置拖拽功能自行去实现排序功能</div>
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

    <CodeLight path="grid/rowDrag/sort/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="还可以同时配置多个触发按钮">
          <div>除了拖拽按钮外，还可以同时配置多个列作为拖拽触发按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
