<template>
  <div>
    <CodeLight path="grid/scroll/colBreak/Demo1">
      <template #tip>
        <!--列头自适应换行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollColBreak')">
          <div>设置 <ApiLink name="grid" prop="show-header-overflow" />=false 启用自适应换行</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollColBreakD12')">
          <div>如果不需要自适应列头高度，建议设置 <ApiLink name="grid" prop="show-header-overflow" />=true 设置标题溢出隐藏可以获得最高渲染性能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
