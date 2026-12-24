<template>
  <div>
    <CodeLight path="table/menu/header/Demo1">
      <template #tip>
        <!--表头菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableMenuHeader')">
          <div>通过 menu-config.header 来配置</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableMenuHeaderD12')">
          <div>当表格被放置在滚动条的容器中，可能会导致菜单面板被遮挡，可以通过设置 <ApiLink name="grid" prop="menu-config" />.<ApiLink name="grid" prop="transfer" /> 参数解决</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
