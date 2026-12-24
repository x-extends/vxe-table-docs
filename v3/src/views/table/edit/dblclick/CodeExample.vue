<template>
  <div>
    <CodeLight path="table/edit/dblclick/Demo1">
      <template #tip>
        <!--双击编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditDblclick')">
          <div>通过 edit-config.trigger=dblclick 设置双击模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
