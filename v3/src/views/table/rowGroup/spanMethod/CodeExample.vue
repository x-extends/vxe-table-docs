<template>
  <div>
    <CodeLight path="table/rowGroup/spanMethod/Demo1">
      <template #tip>
        <!--自定义合并-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowGroupSpanMethod')">
          <div>通过 <ApiLink name="table" prop="span-method" /> 自定义合并行函数，将对分组行进行合并</div>
        </vxe-tip>
        <!--如何优化合并-->
        <vxe-tip status="error" :title="$t('app.compTips.tableRowGroupSpanMethodD12')">
          <div>合并会影响渲染性能，如果是非连续的小范围合并，则不影响性能。当所有行都被合并为一个单元格时就等同于关闭纵向虚拟滚动，当所有列都被合并为一个单元格时就等同于关闭横向虚拟滚动。应该避免合并范围过大的使用场景</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="warning" :title="$t('app.compTips.tableRowGroupSpanMethodD13')">
          <div>如果使用 <ApiLink name="grid" prop="merge-cells" /> 方式则是全功能的，支持虚拟滚动；</div>
          <div>如果使用 <ApiLink name="grid" prop="span-method" /> 方式的虚拟滚动支持部分功能，存在功能限制：如果进行跨行合并，则不支持纵向虚拟滚动；如果进行跨列合并，则不支持横向虚拟滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
