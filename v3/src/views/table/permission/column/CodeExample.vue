<template>
  <div>
    <CodeLight path="table/permission/column/Demo1">
      <template #tip>
        <!--列权限-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tablePermissionColumn')">
          <div>通过给右键菜单选项配置 <ApiLink name="column" prop="permission-code" /> 权限码后，会根据权限来自动隐藏</div>
        </vxe-tip>
        <!--查看 全局权限控制-->
        <vxe-tip status="success" :title="$t('app.compTips.tablePermissionColumnD12')">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
