<template>
  <div>
    <CodeLight path="table/rowDrag/tree/base/Demo1">
      <template #tip>
        <!--树拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowDragTreeBase')">
          <div>树结构的拖动，默认情况下可以拖拽第一级的数据</div>
        </vxe-tip>
        <!--树拖拽注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableRowDragTreeBaseD12')">
          <div>树拖拽功能仅支持 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="transform" /> 模式</div>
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
