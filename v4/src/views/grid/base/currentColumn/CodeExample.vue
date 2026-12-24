<template>
  <div>
    <CodeLight path="grid/base/currentColumn/Demo1">
      <template #tip>
        <!--高亮列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseCurrentColumn')">
          <div>通过设置 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/currentColumn/Demo2">
      <template #tip>
        <!--是否允许被选择-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseCurrentColumnD21')">
          <div>通过设置 <ApiLink name="grid" prop="current-column-config" />.<ApiLink name="grid" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
