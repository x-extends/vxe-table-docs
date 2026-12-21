<template>
  <div>
    <CodeLight path="grid/validate/mode/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单个错误提示模式">
          <div>校验失败时只显示单个错误提示，为默认校验模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/validate/mode/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="校验模式">
          <div>通过设置 <ApiLink name="grid" prop="valid-config" />.<ApiLink name="grid" prop="mode" />='full' 设置为同时多个错误提示模式，调用 fullValidate 方法校验，用法是一样的。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
