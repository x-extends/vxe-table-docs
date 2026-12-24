<template>
  <div>
    <CodeLight path="grid/custom/template/footer/Demo1">
      <template #tip>
        <!--自定义表尾模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomTemplateFooter')">
          <div>通过插槽 customFooter 自定义弹窗尾部区域内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/footer/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomTemplateFooterD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/footer/Demo3">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomTemplateFooterD31')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
