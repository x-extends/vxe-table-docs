<template>
  <div>
    <CodeLight path="table/base/loading/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="设置 属性可以使用自带的加载效果">
          <div>通过设置 <ApiLink name="table" prop="loading" /> 属性可以使用自带的加载效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/loading/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="加载中图标及文字">
          <div>修改加载中图标及文字</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/loading/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="加载中插槽">
          <div>自定义加载中插槽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
