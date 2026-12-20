<template>
  <div>
    <CodeLight path="table/footer/footerFormat/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="局部自定义 格式化表尾内容">
          <div>局部自定义 <ApiLink name="column" prop="footer-formatter" /> 格式化表尾内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/footer/footerFormat/Demo2" :extra-imports="['./demo2.footerFormat.ts']">
      <template #tip>
        <vxe-tip status="primary" title="全局格式化内容">
          <div>全局格式化内容，使用 <ApiLink name="column" prop="footer-formatter" /> 添加格式函数，会在渲染的时候自动调用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
