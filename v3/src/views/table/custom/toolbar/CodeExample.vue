<template>
  <div>
    <CodeLight path="table/custom/toolbar/Demo1" preview-path="/resource/docsImg/table_custom_toolbar.gif">
      <template #tip>
        <vxe-tip status="primary" title="列个性化设置功能">
          <div>通过设置 <ApiLink name="toolbar" prop="custom" /> 启用列个性化设置功能</div>
        </vxe-tip>
        <vxe-tip status="error" title="按需加载组件">
          <div>如果是按需加载，打印功能需要导入 <ApiLink name="button" redirect />,<ApiLink name="number-input" redirect />,<ApiLink name="modal" redirect />,<ApiLink name="drawer" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/toolbar/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
