<template>
  <div>
    <CodeLight path="grid/edit/showNegativeStatus/Demo1" preview-path="/resource/docsImg/table_edit_show_negativeS_status.gif">
      <template #tip>
        <vxe-tip status="primary" title="负数自动标红">
          <div>通过 <ApiLink name="grid" prop="edit-render" />.<ApiLink name="grid" prop="showNegativeStatus" /> 启用负数自动显示红色字体</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意只要特定的控件才支持自动显示负数标红</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
