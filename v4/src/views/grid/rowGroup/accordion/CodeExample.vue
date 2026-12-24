<template>
  <div>
    <CodeLight path="grid/rowGroup/accordion/Demo1">
      <template #tip>
        <!--手风琴效果-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupAccordion')">
          <div>通过配置 <ApiLink name="table" prop="aggregate-config" />.<ApiLink name="table" prop="accordion" /> 属性来开启同一级的节点，限制只能展开一个</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
