<template>
  <div>
    <CodeLight path="grid/export/modes/Demo1">
      <template #tip>
        <!--自定义选择数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportModes')">
          <div>通过设置 export-config.remote 服务端导出和 export-config.modes 自定义导出模式列表</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridExportModesD12')">
          <div>内置模式：current（当前页）、selected（勾选的数据）</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
