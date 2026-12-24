<template>
  <div>
    <CodeLight path="grid/custom/template/default/Demo1">
      <template #tip>
        <!--自定义默认模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomTemplateDefault')">
          <div>通过插槽 customDefault 自定义弹窗默认区域内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/default/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomTemplateDefaultD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/default/Demo3">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomTemplateDefaultD31')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
