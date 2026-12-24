<template>
  <div>
    <CodeLight path="table/custom/toolbar/Demo1" preview-path="/resource/docsImg/table_custom_toolbar.gif">
      <template #tip>
        <!--关联工具栏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomToolbar')">
          <div>通过设置 <ApiLink name="toolbar" prop="custom" /> 启用列个性化设置功能</div>
        </vxe-tip>
        <!--按需加载组件-->
        <vxe-tip status="error" :title="$t('app.compTips.tableCustomToolbarD12')">
          <div>如果是按需加载，打印功能需要导入 <ApiLink name="button" redirect />,<ApiLink name="number-input" redirect />,<ApiLink name="modal" redirect />,<ApiLink name="drawer" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/toolbar/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomToolbarD21')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
