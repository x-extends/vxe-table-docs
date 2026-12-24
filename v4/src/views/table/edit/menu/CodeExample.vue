<template>
  <div>
    <CodeLight path="table/edit/menu/Demo1">
      <template #tip>
        <!--使用右键菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditMenu')">
          <div>通过 <ApiLink name="table" prop="menu-config" /> 自定义右键菜单，实现增删改查操作</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
