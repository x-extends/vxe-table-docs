<template>
  <div>
    <CodeLight path="grid/base/basic/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="配置式表格">
          <div>适合用于低代码平台，纯 JSON 生成表单</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/basic/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="动态列控制">
          <div>通过动态修改 <ApiLink name="grid" prop="columns" /> 控制列的显示与隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
