<template>
  <div>
    <CodeLight path="grid/form/search/Demo1">
      <template #tip>
        <!--查询表单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFormSearch')">
          <div>配置式表单由 <ApiLink name="grid" prop="form-config" />.items 和 <ApiLink name="grid" prop="form-config" />.data 来渲染，表单事件可以通过 <ApiLink name="grid" prop="form-submit" /> 和 <ApiLink name="grid" prop="form-reset" /> 监听</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridFormSearchD12')">
          <div>如果是按需加载，表单功能需要导入 <ApiLink name="form" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
