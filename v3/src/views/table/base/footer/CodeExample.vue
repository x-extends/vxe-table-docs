<template>
  <div>
    <CodeLight path="table/base/footer/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="表尾和">
          <div>通过设置 <ApiLink name="table" prop="show-footer" /> 开启表尾和 <ApiLink name="table" prop="footer-data" /> 设置表尾数据，结构和 data 一致</div>
        </vxe-tip>
        <vxe-tip status="success" title="参数 是响应式">
          <div>参数 <ApiLink name="table" prop="footer-data" /> 是响应式的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/footer/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="多行表尾数据">
          <div>通过 <ApiLink name="table" prop="footer-data" /> 传入数组，数组中的每个对象对应一行表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
