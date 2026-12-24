<template>
  <div>
    <CodeLight path="grid/cellTemplate/vxe-input/Demo1">
      <template #tip>
        <!--VxeInput 单行输入框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellTemplateVxeInput')">
          <div>查看 <ApiLink name="input" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cellTemplate/vxe-input/Demo2">
      <template #tip>
        <!--自定义 JSX 模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellTemplateVxeInputD21')">
          <div>在列配置 <ApiLink name="column" prop="slots" /> 中使用 JSX 方式渲染自定义单元格模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
