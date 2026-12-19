<template>
  <div>
    <CodeLight path="table/permission/menu/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="右键菜单权限">
          通过给右键菜单选项配置 <ApiLink name="column" prop="permissionCode" /> 权限码后，会根据权限来自动隐藏
        </vxe-tip>
        <vxe-tip status="success" title="查看 全局权限控制">
          查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
