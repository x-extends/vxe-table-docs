<template>
  <div>
    <CodeLight path="grid/custom/template/header/Demo1">
      <template #tip>
        <!--自定义表头模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomTemplateHeader')">
          <div>通过插槽 customHeader 自定义弹窗头部区域内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/header/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomTemplateHeaderD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/header/Demo3">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomTemplateHeaderD31')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
