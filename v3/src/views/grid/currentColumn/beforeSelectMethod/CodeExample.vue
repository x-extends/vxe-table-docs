<template>
  <div>
    <CodeLight path="grid/currentColumn/beforeSelectMethod/Demo1">
      <template #tip>
        <!--拦截选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCurrentColumnBeforeSelectMethod')">
          <div>通过设置 <ApiLink name="grid" prop="current-column-config" />.<ApiLink name="grid" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
