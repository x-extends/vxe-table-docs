<template>
  <div>
    <CodeLight path="table/edit/click/Demo1">
      <template #tip>
        <!--单击编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditClick')">
          <div>通过 edit-config.trigger=click 设置单击模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
