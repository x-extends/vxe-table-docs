<template>
  <div>
    <CodeLight path="grid/filter/manual/Demo1">
      <template #tip>
        <!--手动弹出-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterManual')">
          <div>通过调用 <ApiLink name="grid" prop="openFilter" /> 与 <ApiLink name="grid" prop="closeFilter" /> 手动触发或关闭筛选面板</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridFilterManualD12')">
          <div>如果是有筛选图标按钮，则弹出面板先对于筛选图标按钮居中，否则相对于单元格居中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
