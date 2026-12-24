<template>
  <div>
    <CodeLight path="grid/tree/line/type/Demo1">
      <template #tip>
        <!--线类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeLineType')">
          <div>通过配置 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="table" prop="lineType" /> 来设置连接线的样式类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
