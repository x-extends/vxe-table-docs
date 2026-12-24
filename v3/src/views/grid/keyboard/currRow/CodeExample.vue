<template>
  <div>
    <CodeLight path="grid/keyboard/currRow/Demo1">
      <template #tip>
        <!--高亮行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridKeyboardCurrRow')">
          <div>通过设置 <ApiLink name="grid" prop="keyboard-config" />.<ApiLink name="grid" prop="isArrow" /> 启用快捷键操作</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/keyboard/currRow/Demo2">
      <template #tip>
        <!--高亮行-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridKeyboardCurrRowD21')">
          <div>通过设置 <ApiLink name="grid" prop="mouse-config" />.<ApiLink name="grid" prop="selected" /> 与 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="isCurrent" /> 同时启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/keyboard/currRow/Demo3">
      <template #tip>
        <!--高亮行-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridKeyboardCurrRowD31')">
          <div>通过 <ApiLink name="grid" prop="current-row-config" />.<ApiLink name="grid" prop="isFollowSelected" /> 启用跟随单元格选中而移动高亮行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
