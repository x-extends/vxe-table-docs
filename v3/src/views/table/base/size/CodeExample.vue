<template>
  <div>
    <CodeLight path="table/base/size/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="大小尺寸">
          <div>通过设置 <ApiLink name="table" prop="size" />="xlarge" 调整表格为超大尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="大小为 large">
          <div>通过设置 <ApiLink name="table" prop="size" />="large" 调整表格为大尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="默认大小">
          <div>不设置 <ApiLink name="table" prop="size" /> 时使用默认尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="大小为 medium">
          <div>通过设置 <ApiLink name="table" prop="size" />="medium" 调整表格为中等尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo5">
      <template #tip>
        <vxe-tip status="primary" title="大小为 small">
          <div>通过设置 <ApiLink name="table" prop="size" />="small" 调整表格为小尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo6">
      <template #tip>
        <vxe-tip status="primary" title="大小为 mini">
          <div>通过设置 <ApiLink name="table" prop="size" />="mini" 调整表格为迷你尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
