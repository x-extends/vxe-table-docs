<template>
  <div>
    <CodeLight path="grid/tree/menu/Demo1">
      <template #tip>
        <!--右键菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeMenu')">
          <div>通过 <ApiLink name="grid" prop="menu-config" /> 配置树节点的右键菜单，支持展开、收缩节点等操作</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Arrow Up ↑ | 移动到上一个菜单选项 |
            | Arrow Down ↓ | 移动到下一个菜单选项 |
            | Arrow Left ← | 关闭二级菜单 |
            | Arrow Right → | 打开二级菜单 |
            | Esc | 关闭菜单选项 |
            | Enter | 选中当前菜单选项 |
            | Spacebar | 选中当前菜单选项 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
