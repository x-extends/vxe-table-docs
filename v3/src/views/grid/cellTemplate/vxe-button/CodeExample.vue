<template>
  <div>
    <CodeLight path="grid/cellTemplate/vxe-button/Demo1">
      <template #tip>
        <!--VxeButton 按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellTemplateVxeButton')">
          <div>查看 <ApiLink name="button" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cellTemplate/vxe-button/Demo2">
      <template #tip>
        <!--自定义 JSX 模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellTemplateVxeButtonD21')">
          <div>在列配置 <ApiLink name="column" prop="slots" /> 中使用 JSX 方式渲染自定义单元格模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
