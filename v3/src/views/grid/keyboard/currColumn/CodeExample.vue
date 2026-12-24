<template>
  <div>
    <CodeLight path="grid/keyboard/currColumn/Demo1">
      <template #tip>
        <!--高亮列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridKeyboardCurrColumn')">
          <div>通过设置 <ApiLink name="grid" prop="keyboard-config" />.<ApiLink name="grid" prop="isArrow" /> 启用快捷键操作</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/keyboard/currColumn/Demo2">
      <template #tip>
        <!--高亮列与单元格选中-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridKeyboardCurrColumnD21')">
          <div>通过设置 <ApiLink name="grid" prop="mouse-config" />.<ApiLink name="grid" prop="selected" /> 与 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="isCurrent" /> 同时启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/keyboard/currColumn/Demo3">
      <template #tip>
        <!--跟随选中移动高亮列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridKeyboardCurrColumnD31')">
          <div>通过 <ApiLink name="grid" prop="current-column-config" />.<ApiLink name="grid" prop="isFollowSelected" /> 启用跟随单元格选中而移动高亮列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
