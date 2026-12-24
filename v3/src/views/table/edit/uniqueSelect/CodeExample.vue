<template>
  <div>
    <CodeLight path="table/edit/uniqueSelect/Demo1" preview-path="/resource/docsImg/table_edit_unique_select.gif">
      <template #tip>
        <!--实现每行唯一下拉选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditUniqueSelect')">
          <div>在编辑插槽中通过禁用已被其他行选择的选项，实现下拉选项的唯一性</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
