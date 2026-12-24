<template>
  <div>
    <CodeLight path="grid/menu/suffixConfig/Demo1">
      <template #tip>
        <!--自定义后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridMenuSuffixConfig')">
          <div>通过 <ApiLink name="grid" prop="suffix-config" /> 参数来配置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/menu/suffixConfig/Demo2">
      <template #tip>
        <!--使用 svg 图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridMenuSuffixConfigD21')">
          <div>通过 <ApiLink name="grid" prop="suffix-config" />.<ApiLink name="grid" prop="icon" /> 使用 SVG 渲染自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
