<template>
  <div>
    <CodeLight path="grid/export/types/Demo1">
      <template #tip>
        <!--自定义保存类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportTypes')">
          <div>通过设置 export-config.types 设置导出文件类型列表。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
