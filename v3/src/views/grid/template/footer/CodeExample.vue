<template>
  <div>
    <CodeLight path="grid/template/footer/Demo1">
      <template #tip>
        <!--自定义表尾模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplateFooter')">
          <div>表尾单元格模板，使用插槽 <ApiLink name="column" prop="footer" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/footer/Demo2">
      <template #tip>
        <!--自定义表尾模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTemplateFooterD21')">
          <div>使用 JSX <ApiLink name="column" prop="footer" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
