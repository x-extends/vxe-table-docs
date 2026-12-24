<template>
  <div>
    <CodeLight path="grid/menu/prefixConfig/Demo1">
      <template #tip>
        <!--自定义前缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridMenuPrefixConfig')">
          <div>通过 <ApiLink name="grid" prop="prefix-config" /> 参数来配置</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridMenuPrefixConfigD12')">
          <div>当表格被放置在滚动条的容器中，可能会导致菜单面板被遮挡，可以通过设置 <ApiLink name="grid" prop="menu-config" />.<ApiLink name="grid" prop="transfer" /> 参数解决</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/menu/prefixConfig/Demo2">
      <template #tip>
        <!--使用 svg 图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridMenuPrefixConfigD21')">
          <div>通过 <ApiLink name="grid" prop="prefix-config" />.<ApiLink name="grid" prop="icon" /> 使用 SVG 渲染自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
