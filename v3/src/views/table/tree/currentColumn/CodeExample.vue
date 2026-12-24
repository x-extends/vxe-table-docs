<template>
  <div>
    <CodeLight path="table/tree/currentColumn/Demo1">
      <template #tip>
        <!--高亮列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeCurrentColumn')">
          <div>通过设置 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/currentColumn/Demo2">
      <template #tip>
        <!--是否允许被选择-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeCurrentColumnD21')">
          <div>通过设置 <ApiLink name="table" prop="current-column-config" />.<ApiLink name="table" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
