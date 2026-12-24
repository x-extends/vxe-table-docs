<template>
  <div>
    <CodeLight path="grid/rowResizable/textarea/Demo1">
      <template #tip>
        <!--实现自适应文本域-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowResizableTextarea')">
          <div>当拖拽行高时，自动更新文本域高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
