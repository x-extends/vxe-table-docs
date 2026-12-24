<template>
  <div>
    <CodeLight path="table/other/lineEllipsis/Demo1">
      <template #tip>
        <!--实现多行文本溢出省略-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableOtherLineEllipsis')">
          <div>单元格内多行文本超出时自动省略并显示完整提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
