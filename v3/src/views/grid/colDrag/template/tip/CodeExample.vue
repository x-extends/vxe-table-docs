<template>
  <div>
    <CodeLight path="grid/colDrag/template/tip/Demo1">
      <template #tip>
        <!--自定义提示模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragTemplateTip')">
          <div>自定义 <ApiLink name="grid" prop="column-drag-tip" /> 插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/colDrag/template/tip/Demo2">
      <template #tip>
        <!--自定义提示模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridColDragTemplateTipD21')">
          <div>自定义 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="slots" />.<ApiLink name="grid" prop="tip" /> 插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/colDrag/template/tip/Demo3">
      <template #tip>
        <!--自定义提示模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridColDragTemplateTipD31')">
          <div>自定义 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="slots" />.<ApiLink name="grid" prop="tip" /> JSX 插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
