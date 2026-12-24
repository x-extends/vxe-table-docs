<template>
  <div>
    <CodeLight path="table/edit/cascadingSelect/Demo1">
      <template #tip>
        <!--实现多列下拉联动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditCascadingSelect')">
          <div>在单元格编辑插槽中通过下拉选择实现级联选项列表，根据前一列的值动态加载后一列的选项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
