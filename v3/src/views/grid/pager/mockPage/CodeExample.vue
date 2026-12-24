<template>
  <div>
    <CodeLight path="grid/pager/mockPage/Demo1">
      <template #tip>
        <!--实现前端分页-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPagerMockPage')">
          <div>通过设置 <ApiLink name="grid" prop="pager-config" /> 开启表格分页</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridPagerMockPageD12')">
          <div>如果是按需加载，分页功能需要导入 <ApiLink name="pager" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
