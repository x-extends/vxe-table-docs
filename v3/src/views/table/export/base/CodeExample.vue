<template>
  <div>
    <CodeLight path="table/export/base/Demo1">
      <template #tip>
        <!--导出数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExportBase')">
          <div>通过调用 exportData 可以直接将表格数据导出到文件中</div>
        </vxe-tip>
        <!--按需加载组件-->
        <vxe-tip status="error" :title="$t('app.compTips.tableExportBaseD12')">
          <div>如果是按需加载，打印功能需要导入 <ApiLink name="checkbox" redirect />,<ApiLink name="select" redirect />,<ApiLink name="button" redirect />,<ApiLink name="input" redirect />,<ApiLink name="modal" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
