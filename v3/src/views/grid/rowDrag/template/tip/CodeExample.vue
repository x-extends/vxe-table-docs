<template>
  <div>
    <CodeLight path="grid/rowDrag/template/tip/Demo1" preview-path="/resource/docsImg/table_row_drag_template_tip.gif">
      <template #tip>
        <vxe-tip status="primary" title="自定义拖拽提示插槽">
          <div>通过插槽 tip 自定义拖拽提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowDrag/template/tip/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义提示模板">
          <div>自定义 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="slots" />.<ApiLink name="grid" prop="tip" /> 插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowDrag/template/tip/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="自定义提示模板">
          <div>自定义 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="slots" />.<ApiLink name="grid" prop="tip" /> JSX 插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
