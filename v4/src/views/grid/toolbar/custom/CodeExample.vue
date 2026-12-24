<template>
  <div>
    <CodeLight path="grid/toolbar/custom/Demo1">
      <template #tip>
        <!--个性化设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridToolbarCustom')">
          <div>工具栏：通过 <ApiLink name="grid" prop="toolbar-config" /> 属性配置，支持显示/隐藏列、列宽拖动状态的保存功能，可以通过表格的 <ApiLink name="table" prop="custom-config" /> 参数开启将列个性化的设置状态保存到本地</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridToolbarCustomD12')">
          <div>内置 code 功能：custom 个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/toolbar/custom/Demo2">
      <template #tip>
        <!--个性化设置-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridToolbarCustomD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" /> 设置弹窗模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/toolbar/custom/Demo3">
      <template #tip>
        <!--个性化设置-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridToolbarCustomD31')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" /> 设置抽屉模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
