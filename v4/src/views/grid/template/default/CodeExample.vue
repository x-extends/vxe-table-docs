<template>
  <div>
    <CodeLight path="grid/template/default/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义单元格模板">
          <div>单元格模板，使用插槽 <ApiLink name="column" prop="default" /> 来自定义模板</div>
        </vxe-tip>
        <vxe-tip status="success" title="补充说明">
          <div>渲染性能：提前转换好数据给data=[{...}]（最优） > <ApiLink name="column" prop="formatter" />格式化，field值发生变化时调用（优） > <ApiLink name="column" prop="slots" />自定义插槽模板，实时响应调用（差）</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/default/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义单元格模板">
          <div>使用 JSX <ApiLink name="column" prop="default" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
