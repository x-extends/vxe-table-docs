<template>
  <div>
    <CodeLight path="grid/tree/checkbox/cascadeChild/Demo1" preview-path="/resource/docsImg/table_tree_checkbox_cascade_child.gif">
      <template #tip>
        <!--父子不关联与单向联动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeCheckboxCascadeChild')">
          <div>只对 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="checkStrictly" /> 和 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="cascadeChild" /> 有效，开启后，勾选或取消勾选父节点时，会自动同步勾选或取消其所有子孙节点；但勾选或取消子节点时，不会影响父节点及祖先节点的选中状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
