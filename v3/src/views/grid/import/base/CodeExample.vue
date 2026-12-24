<template>
  <div>
    <CodeLight path="grid/import/base/Demo1">
      <template #tip>
        <!--导入数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportBase')">
          <div>导入数据时需要列字段匹配上，可以在导出时将参数设置为 <ApiLink name="grid" prop="original" /> 源数据导出</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridImportBaseD12')">
          <div>如果是按需加载，导入功能需要导入 <ApiLink name="select" redirect />,<ApiLink name="button" redirect />,<ApiLink name="upload" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
