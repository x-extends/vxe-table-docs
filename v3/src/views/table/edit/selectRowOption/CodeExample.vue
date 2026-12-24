<template>
  <div>
    <CodeLight path="table/edit/selectRowOption/Demo1">
      <template #tip>
        <!--实现每行独立下拉选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditSelectRowOption')">
          <div>在编辑插槽中根据当前行数据动态生成下拉选项，实现每行不同的下拉列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
