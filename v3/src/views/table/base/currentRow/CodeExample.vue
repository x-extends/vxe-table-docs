<template>
  <div>
    <CodeLight path="table/base/currentRow/Demo1">
      <template #tip>
        <!--高亮行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseCurrentRow')">
          <div>使用 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/currentRow/Demo2">
      <template #tip>
        <!--是否允许被选择-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseCurrentRowD21')">
          <div>通过设置 <ApiLink name="table" prop="current-row-config" />.<ApiLink name="table" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
