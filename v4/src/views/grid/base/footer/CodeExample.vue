<template>
  <div>
    <CodeLight path="grid/base/footer/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="表尾数据">
          <div>通过设置 <ApiLink name="grid" prop="footer-data" /> 设置表尾数据和 <ApiLink name="grid" prop="show-footer" /> 开启表尾展示</div>
        </vxe-tip>
        <vxe-tip status="success" title="补充说明">
          <div>参数 <ApiLink name="grid" prop="footer-data" /> 是响应式的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/footer/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="多行表尾数据">
          <div>通过 <ApiLink name="grid" prop="footer-data" /> 传入数组，数组中的每个对象对应一行表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
