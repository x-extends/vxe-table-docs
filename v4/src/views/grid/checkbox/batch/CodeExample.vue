<template>
  <div>
    <CodeLight path="grid/checkbox/batch/Demo1" preview-path="/resource/docsImg/table_checkbox_batch.gif">
      <template #tip>
        <vxe-tip status="primary" title="按键批量范围选择">
          <div>通过 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="isShift" /> 启用批量选中,启用后按住快捷键和鼠标批量选取</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/checkbox/batch/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树表格">
          <div>树表格场景下通过 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="isShiftKey" /> 启用批量范围选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
