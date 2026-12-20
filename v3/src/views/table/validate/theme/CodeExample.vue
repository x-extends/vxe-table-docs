<template>
  <div>
    <CodeLight path="table/validate/theme/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="错误提示样式">
          <div>通过设置 <ApiLink name="table" prop="valid-config" />.<ApiLink name="table" prop="theme" />='beautify' 设置为高亮样式</div>
        </vxe-tip>
        <vxe-tip status="success" title="全局参数统一设置">
          <div>建议通过<vxe-link status="primary" :router-link="{ name: 'StartConfig'}">全局参数</vxe-link>设置，保持统一的样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/theme/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="错误提示样式">
          <div>通过设置 <ApiLink name="table" prop="valid-config" />.<ApiLink name="table" prop="msgMode" />='full'，同时显示多个错误提示，调用 fullValidate 方法校验，用法是一样的。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
