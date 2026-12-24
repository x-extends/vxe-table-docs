<template>
  <div>
    <CodeLight path="table/checkbox/range/Demo1" preview-path="/resource/docsImg/table_checkbox_range.gif">
      <template #tip>
        <!--鼠标滑动范围选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCheckboxRange')">
          <div>通过 <ApiLink name="table" prop="range" /> 启用范围选中,启用后鼠标按住复选框的列，向上或向下滑动选取</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableCheckboxRangeD12')">
          <div>该功能不支持 <ApiLink name="grid" prop="tree-config" /> 模式</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 按住复选框的列，向上或向下滑动选取 |
            | MouseLeft + Ctrl | 局部选取/取消 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
