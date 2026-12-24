<template>
  <div>
    <CodeLight path="grid/colDrag/disabledMethod/Demo1">
      <template #tip>
        <!--禁用按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragDisabledMethod')">
          <div>通过 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="disabledMethod" /> 控制拖拽按钮是否禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
