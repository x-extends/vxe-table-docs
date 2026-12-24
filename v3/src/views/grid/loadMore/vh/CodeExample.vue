<template>
  <div>
    <CodeLight path="grid/loadMore/vh/Demo1" preview-path="/resource/docsImg/table_load_more_vh.gif">
      <template #tip>
        <!--实现同时加载行与列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridLoadMoreVH')">
          <div>通过 <ApiLink name="grid" prop="scroll" /> 事件，配合虚拟滚动实现超大列的懒加载方案。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
