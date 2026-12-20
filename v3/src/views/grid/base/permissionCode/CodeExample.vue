<template>
  <div>
    <CodeLight path="grid/base/permissionCode/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="权限码">
          <div>通过给右键菜单选项配置 <ApiLink name="grid" prop="permissionCode" /> 权限码后，会根据权限来自动隐藏</div>
        </vxe-tip>
        <vxe-tip status="success" title="补充说明">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
