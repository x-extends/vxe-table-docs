<template>
  <div>
    <CodeLight path="grid/editRender/readonly/Demo1">
      <template #tip>
        <!--切换编辑与只读-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRenderReadonly')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="enabled" /> 控制是否开启编辑模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
