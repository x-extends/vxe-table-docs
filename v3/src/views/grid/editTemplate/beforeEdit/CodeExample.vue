<template>
  <div>
    <CodeLight path="grid/editTemplate/beforeEdit/Demo1">
      <template #tip>
        <!--阻止激活编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditTemplateBeforeEdit')">
          <div>设置 <ApiLink name="grid" prop="edit-config" /> 的 <ApiLink name="grid" prop="beforeEditMethod" /> 方法判断单元格是否禁用，例如：限制第二行不允许编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/editTemplate/beforeEdit/Demo2">
      <template #tip>
        <!--行模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditTemplateBeforeEditD21')">
          <div>行模式下同样通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="beforeEditMethod" /> 阻止激活编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
