<template>
  <div>
    <CodeLight path="table/edit/multiLineText/Demo1">
      <template #tip>
        <!--实现多行文本编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditMultiLineText')">
          <div>通过 <ApiLink name="column" prop="vertical-align" /> 设置为顶部对齐，实现铺满单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
