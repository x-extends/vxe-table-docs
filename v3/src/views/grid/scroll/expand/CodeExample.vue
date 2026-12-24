<template>
  <div>
    <CodeLight path="grid/scroll/expand/Demo1">
      <template #tip>
        <!--展开行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollExpand')">
          <div>通过 <ApiLink name="grid" prop="virtual-y-config" /> 开启纵向虚拟滚动，同时使用展开行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
