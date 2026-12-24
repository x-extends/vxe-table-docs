<template>
  <div>
    <CodeLight path="grid/edit/autoClear/Demo1">
      <template #tip>
        <!--自动清除编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditAutoClear')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="autoClear" /> 设置是否自动清除编辑状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/autoClear/Demo2">
      <template #tip>
        <!--设置表格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditAutoClearD21')">
          <div>设置表格高度，并通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="autoClear" /> 关闭自动清除编辑状态，需要手动调用 <ApiLink name="grid" prop="clearEdit" /> 才能关闭编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
