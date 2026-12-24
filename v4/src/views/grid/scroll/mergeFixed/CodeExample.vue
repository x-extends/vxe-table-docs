<template>
  <div>
    <CodeLight path="grid/scroll/mergeFixed/Demo1">
      <template #tip>
        <!--合并与复杂功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollMergeFixed')">
          <div>虚拟渲染同时使用单元格合并与自适应行高，可以通过设置参数 <ApiLink name="table" prop="merge-cells" /> 或调用函数 <ApiLink name="table" prop="setMergeCells" />、<ApiLink name="table" prop="setMergeCells" /> 来控制单元格的临时合并状态</div>
        </vxe-tip>
        <!--如何优化合并-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollMergeFixedD12')">
          <div>合并会影响渲染性能，如果是非连续的小范围合并，则不影响性能。当所有行都被合并为一个单元格时就等同于关闭纵向虚拟滚动，当所有列都被合并为一个单元格时就等同于关闭横向虚拟滚动。应该避免合并范围过大的使用场景</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridScrollMergeFixedD13')">
          <div>如果使用 <ApiLink name="grid" prop="merge-cells" /> 方式则是全功能的，支持虚拟滚动；</div>
          <div>如果使用 <ApiLink name="grid" prop="span-method" /> 方式的虚拟滚动支持部分功能，存在功能限制：如果进行跨行合并，则不支持纵向虚拟滚动；如果进行跨列合并，则不支持横向虚拟滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
