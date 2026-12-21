<template>
  <div>
    <CodeLight path="grid/menu/prefixConfig/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义前缀">
          <div>通过 <ApiLink name="grid" prop="prefix-config" /> 参数来配置</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>当表格被放置在滚动条的容器中，可能会导致菜单面板被遮挡，可以通过设置 <ApiLink name="grid" prop="menu-config" />.<ApiLink name="grid" prop="transfer" /> 参数解决</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/menu/prefixConfig/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="使用 svg 图标">
          <div>通过 <ApiLink name="grid" prop="prefix-config" />.<ApiLink name="grid" prop="icon" /> 使用 SVG 渲染自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
