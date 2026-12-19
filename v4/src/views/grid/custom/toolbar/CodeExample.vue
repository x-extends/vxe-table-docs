<template>
  <div>
    <CodeLight path="grid/custom/toolbar/Demo1" preview-path="/resource/docsImg/table_custom_toolbar.gif">
      <template #tip>
        <vxe-tip status="primary" title="个性化设置">
          <div>通过设置 <ApiLink name="grid" prop="toolbar-config" />.<ApiLink name="grid" prop="custom" /> 启用列个性化设置功能</div>
        </vxe-tip>
        <vxe-tip status="error" title="按需加载组件">
          <div>如果是按需加载，个性化设置功能需要导入 <ApiLink name="button" redirect />、<ApiLink name="number-input" redirect />、<ApiLink name="modal" redirect />、<ApiLink name="drawer" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/toolbar/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组列头">
          <div>分组列头，通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="immediate" /> 支持分组列拖拽排序</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>如果需要拖拽分组列，分组列头需要设置唯一的 field 字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
