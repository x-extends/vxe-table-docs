<template>
  <div>
    <CodeLight path="table/footer/footerData/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="表尾和">
          <div>通过设置 <ApiLink name="table" prop="show-footer" /> 开启表尾和 <ApiLink name="table" prop="footer-data" /> 设置表尾数据，结构和 data 一致</div>
        </vxe-tip>
        <vxe-tip status="success" title="参数 和 一样都是响应式">
          <div>参数 <ApiLink name="table" prop="footer-data" /> 和 <ApiLink name="table" prop="data" /> 一样都是响应式的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/footer/footerData/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="多行表尾数据">
          <div>通过 <ApiLink name="table" prop="footer-data" /> 传入多行数据，数组中的每个对象对应一行表尾</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
