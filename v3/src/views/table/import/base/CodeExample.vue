<template>
  <div>
    <CodeLight path="table/import/base/Demo1">
      <template #tip>
        <!--导入数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableImportBase')">
          <div>导入数据时需要列字段匹配上，可以在导出时将参数设置为 original 源数据导出，支持自动识别表头 field 和 title 导入</div>
        </vxe-tip>
        <!--按需加载组件-->
        <vxe-tip status="error" :title="$t('app.compTips.tableImportBaseD12')">
          <div>如果是按需加载，导入功能需要导入 <ApiLink name="select" redirect />,<ApiLink name="button" redirect />,<ApiLink name="upload" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
