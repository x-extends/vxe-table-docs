<template>
  <div>
    <CodeLight path="grid/merge/spanMethod/Demo1">
      <template #tip>
        <!--自定义合并行与列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridMergeSpanMethod')">
          <div>通过 <ApiLink name="grid" prop="span-method" /> 自定义合并行函数，将多行相同字段值的数据合并为一行</div>
        </vxe-tip>
        <!--如何优化合并-->
        <vxe-tip status="error" :title="$t('app.compTips.gridMergeSpanMethodD12')">
          <div>合并会影响渲染性能，如果是非连续的小范围合并，则不影响性能。当所有行都被合并为一个单元格时就等同于关闭纵向虚拟滚动，当所有列都被合并为一个单元格时就等同于关闭横向虚拟滚动。应该避免合并范围过大的使用场景</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridMergeSpanMethodD13')">
          <div>如果使用 <ApiLink name="grid" prop="merge-cells" /> 方式则是全功能的，支持虚拟滚动；</div>
          <div>如果使用 <ApiLink name="grid" prop="span-method" /> 方式的虚拟滚动支持部分功能，存在功能限制：如果进行跨行合并，则不支持纵向虚拟滚动；如果进行跨列合并，则不支持横向虚拟滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/merge/spanMethod/Demo2">
      <template #tip>
        <!--自定义合并列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridMergeSpanMethodD21')">
          <div>通过 <ApiLink name="grid" prop="span-method" /> 自定义合并列函数，将多行对应的字段合并为一列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
