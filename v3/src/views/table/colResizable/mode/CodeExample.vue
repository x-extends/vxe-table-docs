<template>
  <div>
    <CodeLight path="table/colResizable/mode/Demo1" preview-path="/resource/docsImg/table_col_resizable_mode_auto.gif">
      <template #tip>
        <vxe-tip status="primary" title="调整列宽">
          <div>调整列宽之后，对于未设置列宽的列会重新动态分配剩余宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/colResizable/mode/Demo2" preview-path="/resource/docsImg/table_col_resizable_mode_fixed.gif">
      <template #tip>
        <vxe-tip status="primary" title="固定宽度模式">
          <div>通过设置 <ApiLink name="table" prop="resizable-config" />.<ApiLink name="table" prop="dragMode" />='fixed' 属性启用固定宽度模式</div>
        </vxe-tip>
        <vxe-tip status="error" title="拖拽模式注意事项">
          <div>在该模式下拖拽列宽之后将会始终保持和界面看到的列宽完全一致，不会再重新动态分配剩余列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
