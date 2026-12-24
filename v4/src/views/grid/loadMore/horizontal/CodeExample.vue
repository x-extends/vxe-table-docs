<template>
  <div>
    <CodeLight path="grid/loadMore/horizontal/Demo1" preview-path="/resource/docsImg/table_load_more_horizontal.gif">
      <template #tip>
        <!--实现加载列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridLoadMoreHorizontal')">
          <div>通过 <ApiLink name="grid" prop="scroll" /> 事件，配合虚拟滚动实现超大列的懒加载方案。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
