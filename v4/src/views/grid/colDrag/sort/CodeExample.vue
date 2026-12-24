<template>
  <div>
    <CodeLight path="grid/colDrag/sort/Demo1" preview-path="/resource/docsImg/table_col_drag_sort.gif">
      <template #tip>
        <!--拖拽调整列顺序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragSort')">
          <div>通过 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="drag" /> 启用列拖拽排序功能</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 移动到指定列的上面或者下面 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
