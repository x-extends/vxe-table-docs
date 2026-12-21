<template>
  <div>
    <CodeLight path="table/validate/rules/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="校验规则配置">
          <div>单元格编辑场景下通过 <ApiLink name="table" prop="edit-rules" /> 配置校验规则</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/rules/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="行编辑的校验">
          <div>行编辑场景下通过 <ApiLink name="table" prop="edit-rules" /> 配置校验规则</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
