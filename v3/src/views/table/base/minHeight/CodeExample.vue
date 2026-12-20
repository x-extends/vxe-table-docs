<template>
  <div>
    <CodeLight path="table/base/minHeight/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="一个表格高度需要限制最小高度">
          <div>当一个表格高度需要限制最小高度，通过设置 <ApiLink name="table" prop="min-height" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/minHeight/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="最小高与最大高">
          <div>也可以同时设置最小高与最大高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
