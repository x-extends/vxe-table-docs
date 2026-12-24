<template>
  <div>
    <CodeLight path="table/menu/permissionCode/Demo1">
      <template #tip>
        <!--权限码-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableMenuPermissionCode')">
          <div>给菜单项配置 <code>permissionCode</code> 权限码后，会根据当前用户权限自动隐藏或禁用无权限的菜单项</div>
        </vxe-tip>
        <!--查看 全局权限控制-->
        <vxe-tip status="success" :title="$t('app.compTips.tableMenuPermissionCodeD12')">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
