<template>
  <div>
    <CodeLight path="grid/rowDrag/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragIcon')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="icon" />设置自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowDrag/icon/Demo2">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowDragIconD21')">
          <div>通过 <code>#rowDragIcon</code> 插槽自定义拖拽按钮模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
