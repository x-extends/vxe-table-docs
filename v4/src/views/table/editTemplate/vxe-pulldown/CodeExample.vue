<template>
  <div>
    <CodeLight
      path="table/editTemplate/vxe-pulldown/Demo1"
      :extra-imports="['./DemoUserSelectPulldown.vue', './DemoRoleSelectPulldown.vue']"
    >
      <template #tip>
        <vxe-tip status="primary" title="下拉容器">
          <div>查看 <ApiLink name="pulldown" redirect /> 文档 API</div>
        </vxe-tip>
        <vxe-tip status="error" title="组件导入说明">
          <div>需要注意，示例中的组件是全局安装的，非全局需自行导入对应的组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
