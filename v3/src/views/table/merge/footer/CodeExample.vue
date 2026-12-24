<template>
  <div>
    <CodeLight path="table/merge/footer/Demo1">
      <template #tip>
        <!--表尾合并-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableMergeFooter')">
          <div>通过 <ApiLink name="table" prop="merge-footer-items" /> 设置表尾合并项，支持按列合并表尾单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/merge/footer/Demo2">
      <template #tip>
        <!--合并行-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableMergeFooterD21')">
          <div>通过 <ApiLink name="table" prop="merge-footer-items" /> 设置表尾合并项，支持按行合并表尾单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
