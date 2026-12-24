<template>
  <div>
    <CodeLight
      path="table/editTemplate/vxe-pulldown/Demo1"
      :extra-imports="['./DemoUserSelectPulldown.vue', './DemoRoleSelectPulldown.vue']"
    >
      <template #tip>
        <!--VxePulldown 下拉容器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditTemplateVxePulldown')">
          <div>查看 <ApiLink name="pulldown" redirect /> 文档 API</div>
        </vxe-tip>
        <!--组件导入说明-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditTemplateVxePulldownD12')">
          <div>需要注意，示例中的组件是全局安装的，非全局需自行导入对应的组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
