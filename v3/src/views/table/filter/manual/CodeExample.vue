<template>
  <div>
    <CodeLight path="table/filter/manual/Demo1">
      <template #tip>
        <!--手动弹出-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableFilterManual')">
          <div>通过调用 <ApiLink name="table" prop="openFilter" /> 与 <ApiLink name="table" prop="closeFilter" /> 手动触发或关闭筛选面板</div>
        </vxe-tip>
        <!--筛选面板定位-->
        <vxe-tip status="success" :title="$t('app.compTips.tableFilterManualD12')">
          <div>如果是有筛选图标按钮，则弹出面板先对于筛选图标按钮居中，否则相对于单元格居中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
