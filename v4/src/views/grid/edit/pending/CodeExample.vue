<template>
  <div>
    <CodeLight path="grid/edit/pending/Demo1">
      <template #tip>
        <!--标记删除行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditPending')">
          <div>通过 <ApiLink name="grid" prop="setPendingRow" /> 将行标记为待删除状态，并通过 <ApiLink name="grid" prop="getPendingRecords" /> 获取</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
