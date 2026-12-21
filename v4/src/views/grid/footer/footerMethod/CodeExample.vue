<template>
  <div>
    <CodeLight path="grid/footer/footerMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义数据方法">
          <div>旧方式，通过设置 <ApiLink name="grid" prop="show-footer" /> 开启表尾和 <ApiLink name="grid" prop="footer-method" /> 设置自定义表尾数据，接收二维数组</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/footer/footerMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="多行表尾数据">
          <div>通过 <ApiLink name="grid" prop="footer-method" /> 返回二维数组，支持多行表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
