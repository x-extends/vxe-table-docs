<template>
  <div>
    <CodeLight path="table/edit/cellValid/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="调用 函数校验数据">
          <div>通过调用 <ApiLink name="table" prop="validate" /> 函数校验数据，<ApiLink name="table" prop="edit-rules" /> 校验规则配置</div>
        </vxe-tip>
        <vxe-tip status="error" title="单元格校验注意事项">
          <div>如果不指定数据，则默认只校验临时变动的数据，例如新增或修改...等）</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
