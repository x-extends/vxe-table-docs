<template>
  <div>
    <CodeLight path="grid/customEdit/mixing/valid/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="数据校验">
          <div>设置为多行校验模式，通过设置 <ApiLink name="grid" prop="valid-config" />.<ApiLink name="grid" prop="mode" />='full' 设置为同时多个错误提示模式，调用 fullValidate 方法校验，用法是一样的。</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>使用自定义渲染需要配合 <ApiLink name="grid" prop="updateStatus" /> 方法使用，在对应单元格的值发生改变时调用更新校验状态。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/customEdit/mixing/valid/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="禁用指定行编辑">
          <div>禁用指定行编辑，并在自定义编辑插槽中配合 <ApiLink name="grid" prop="updateStatus" /> 实现数据校验</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
