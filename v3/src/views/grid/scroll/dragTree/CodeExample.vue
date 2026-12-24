<template>
  <div>
    <CodeLight path="grid/scroll/dragTree/Demo1">
      <template #tip>
        <!--树拖拽 + 纵向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollDragTree')">
          <div>开启虚拟滚动后，通过行拖拽调整树节点的顺序</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollDragTreeD12')">
          <div>虚拟滚动仅支持 <ApiLink name="grid" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
