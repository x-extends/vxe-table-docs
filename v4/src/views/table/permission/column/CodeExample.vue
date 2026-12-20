<template>
  <div>
    <CodeLight path="table/permission/column/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="列权限">
          <div>通过给右键菜单选项配置 <ApiLink name="column" prop="permission-code" /> 权限码后，会根据权限来自动隐藏</div>
        </vxe-tip>
        <vxe-tip status="success" title="查看 全局权限控制">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
