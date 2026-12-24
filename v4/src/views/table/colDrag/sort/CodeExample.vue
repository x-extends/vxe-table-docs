<template>
  <div>
    <CodeLight path="table/colDrag/sort/Demo1" preview-path="/resource/docsImg/table_col_drag_sort.gif">
      <template #tip>
        <!--拖拽调整列顺序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragSort')">
          <div>通过 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="drag" /> 启用列拖拽排序功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
