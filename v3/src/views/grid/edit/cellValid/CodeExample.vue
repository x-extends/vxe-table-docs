<template>
  <div>
    <CodeLight path="grid/edit/cellValid/Demo1">
      <template #tip>
        <!--单元格校验-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditCellValid')">
          <div>通过调用 <ApiLink name="grid" prop="validate" /> 函数校验数据，<ApiLink name="grid" prop="edit-rules" /> 校验规则配置</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditCellValidD12')">
          <div>如果不指定数据，则默认只校验临时变动的数据，例如新增或修改...等）</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
