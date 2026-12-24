<template>
  <div>
    <CodeLight path="grid/customEdit/mixing/defaulEdit/Demo1">
      <template #tip>
        <!--默认全部编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomEditMixingDefaulEdit')">
          <div>通过编辑功能的查看插槽和编辑插槽同时同一个编辑模板来伪实现多行编辑功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/customEdit/mixing/defaulEdit/Demo2">
      <template #tip>
        <!--禁用指定行编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomEditMixingDefaulEditD21')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="beforeEditMethod" /> 禁用指定行的编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
