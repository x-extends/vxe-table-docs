<template>
  <div>
    <CodeLight path="grid/loadMore/vertical/Demo1" preview-path="/resource/docsImg/table_load_more_vertical.gif">
      <template #tip>
        <!--实现加载行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridLoadMoreVertical')">
          <div>通过 <ApiLink name="grid" prop="scroll" /> 事件，配合虚拟滚动实现流畅的无限加载数据的解决方案。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
