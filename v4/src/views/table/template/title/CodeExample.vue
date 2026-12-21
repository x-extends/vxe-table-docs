<template>
  <div>
    <CodeLight path="table/template/title/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="表头标题模板">
          <div>表头标题模板，使用插槽 <ApiLink name="column" prop="title" /> 来自定义模板</div>
        </vxe-tip>
        <vxe-tip status="success" title="标题">
          <div>标题插槽用于自定义标题，与内置列头功能共存</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/template/title/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组列">
          <div>分组列头使用 <code>#title</code> 插槽自定义标题内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
