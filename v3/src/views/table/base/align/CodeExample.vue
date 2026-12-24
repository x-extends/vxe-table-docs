<template>
  <div>
    <CodeLight path="table/base/align/Demo1">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseAlign')">
          <div>通过 <ApiLink name="column" prop="align" /> 设置指定列的对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/align/Demo2">
      <template #tip>
        <!--表格整体对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseAlignD21')">
          <div>通过 <ApiLink name="table" prop="align" /> 设置表格整体对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/align/Demo3">
      <template #tip>
        <!--表格整体表头对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseAlignD31')">
          <div>通过 <ApiLink name="table" prop="header-align" /> 设置表格整体表头对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/align/Demo4">
      <template #tip>
        <!--表格整体表尾对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseAlignD41')">
          <div>通过 <ApiLink name="table" prop="footer-align" /> 设置表格整体表尾对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
