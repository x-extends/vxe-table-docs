<template>
  <div>
    <CodeLight path="grid/base/minHeight/Demo1">
      <template #tip>
        <!--表格最小高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseHeaderMinHeight')">
          <div>当一个表格高度需要限制最小高度，通过设置 <ApiLink name="table" prop="min-height" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/minHeight/Demo2">
      <template #tip>
        <!--也可以同时设置最小高与最大高-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseMinHeightD21')">
          <div>同时设置 <ApiLink name="grid" prop="min-height" /> 与 <ApiLink name="grid" prop="max-height" />，表格会随数据量在最小高度与最大高度之间自适应</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
