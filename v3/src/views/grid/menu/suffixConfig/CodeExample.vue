<template>
  <div>
    <CodeLight path="grid/menu/suffixConfig/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义后缀">
          <div>通过 <ApiLink name="grid" prop="suffix-config" /> 参数来配置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/menu/suffixConfig/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="使用 svg 图标">
          <div>通过 <ApiLink name="grid" prop="suffix-config" />.<ApiLink name="grid" prop="icon" /> 使用 SVG 渲染自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
