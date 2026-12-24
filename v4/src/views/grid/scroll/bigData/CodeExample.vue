<template>
  <div>
    <CodeLight path="grid/scroll/bigData/Demo1">
      <template #tip>
        <!--百万级数据量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollBigData')">
          <div>当数据量超过虚拟虚拟滚动30万行上限时，会自动启用超大量渲染模式，仅支持通过调用 <ApiLink name="grid" prop="loadData" /> 或者 <ApiLink name="grid" prop="reloadData" /> 来加载数据</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridScrollBigDataD12')">
          <div>超大量数据理论上限：纵向最大可以支持 500w 行，当 gt 为 0 时为总是启用。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollBigDataD13')">
          <div>当启用渲染超大量数据时，对内存的占用较高；当使用超大量数据时，仅用于列表展示，部分功能将会不支持启用。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
