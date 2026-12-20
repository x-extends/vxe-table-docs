<template>
  <div>
    <CodeLight path="table/edit/revert/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="保持原始值状态">
          <div>设置 <ApiLink name="table" prop="keep-source" /> 开启保持原始值状态，通过调用 <ApiLink name="table" prop="revertData" /> 还原数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
