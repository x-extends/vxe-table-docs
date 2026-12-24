<template>
  <div>
    <CodeLight path="grid/loadMore/boundaryY/Demo1">
      <template #tip>
        <!--指定阈值加载行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridLoadMoreBoundaryY')">
          <div>通过 <ApiLink name="grid" prop="virtual-x-config" />.<ApiLink name="grid" prop="threshold" /> 当滚动到边缘指定阈值的时候，触发 <ApiLink name="grid" prop="scroll-boundary" /> 事件，从而使用实现加载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
