<template>
  <div>
    <CodeLight path="grid/rowGroup/checkbox/checked/Demo1">
      <template #tip>
        <!--限制选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupCheckboxChecked')">
          <div>通过配置 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="checkMethod" /> 控制是否允许被勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/checkbox/checked/Demo2">
      <template #tip>
        <!--限制选中-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupCheckboxCheckedD21')">
          <div>通过配置 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="checkMethod" /> 控制是否显示复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
