<template>
  <div>
    <CodeLight path="grid/custom/modal/Demo1">
      <template #tip>
        <!--窗口模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomModal')">
          <div>通过设置 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/modal/Demo2">
      <template #tip>
        <!--分组列头-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomModalD21')">
          <div>分组列头，通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="immediate" /> 支持分组列拖拽排序</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomModalD22')">
          <div>如果需要拖拽分组列，分组列头需要设置唯一的 field 字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
