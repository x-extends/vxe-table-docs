<template>
  <div>
    <CodeLight path="grid/custom/toolbar/Demo1" preview-path="/resource/docsImg/table_custom_toolbar.gif">
      <template #tip>
        <!--个性化设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomToolbar')">
          <div>通过设置 <ApiLink name="grid" prop="toolbar-config" />.<ApiLink name="grid" prop="custom" /> 启用列个性化设置功能</div>
        </vxe-tip>
        <!--按需加载组件-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomToolbarD12')">
          <div>如果是按需加载，个性化设置功能需要导入 <ApiLink name="button" redirect />、<ApiLink name="number-input" redirect />、<ApiLink name="modal" redirect />、<ApiLink name="drawer" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/toolbar/Demo2">
      <template #tip>
        <!--分组列头-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomToolbarD21')">
          <div>分组列头，通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="immediate" /> 支持分组列拖拽排序</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomToolbarD22')">
          <div>如果需要拖拽分组列，分组列头需要设置唯一的 field 字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
