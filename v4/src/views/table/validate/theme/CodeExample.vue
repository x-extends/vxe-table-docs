<template>
  <div>
    <CodeLight path="table/validate/theme/Demo1">
      <template #tip>
        <!--错误提示样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateTheme')">
          <div>通过设置 <ApiLink name="table" prop="valid-config" />.<ApiLink name="table" prop="theme" />='beautify' 设置为高亮样式</div>
        </vxe-tip>
        <!--全局参数统一设置-->
        <vxe-tip status="success" :title="$t('app.compTips.tableValidateThemeD12')">
          <div>建议通过<vxe-link status="primary" :router-link="{ name: 'StartConfig'}">全局参数</vxe-link>设置，保持统一的样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/theme/Demo2">
      <template #tip>
        <!--错误提示样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableValidateThemeD21')">
          <div>同时显示多个错误提示，调用 fullValidate 方法校验，用法是一样的。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/theme/Demo3">
      <template #tip>
        <!--错误提示样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableValidateThemeD31')">
          <div>通过设置 <ApiLink name="table" prop="valid-config" />.<ApiLink name="table" prop="showErrorBackground" /> 显示校验错误单元格背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
