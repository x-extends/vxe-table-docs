<template>
  <div>
    <CodeLight path="grid/menu/width/Demo1">
      <template #tip>
        <!--设置宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridMenuWidth')">
          <div>通过 <ApiLink name="grid" prop="menu-config" />.<ApiLink name="grid" prop="width" /> 来设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/menu/width/Demo2">
      <template #tip>
        <!--设置宽度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridMenuWidthD21')">
          <div>可以通过 css 变量定义菜单选项的宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
