<template>
  <div>
    <CodeLight path="table/keyboard/undoRedo/Demo1">
      <template #tip>
        <!--撤销与重做-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableKeyboardUndoRedo')">
          <div>通过设置 <ApiLink name="table" prop="keyboard-config" />.<ApiLink name="table" prop="isUndoRedo" /> 启用撤销与重做功能</div>
        </vxe-tip>
        <!--支持场景-->
        <vxe-tip status="error" :title="$t('app.compTips.tableKeyboardUndoRedoD12')">
          <div>✔️支持设置最大栈的历史步数</div>
          <div>✔️支持单元格编辑</div>
          <div>✔️支持新增行</div>
          <div>✔️支持删除行</div>
          <div>✔️支持复制粘贴</div>
          <div>✔️支持拖拽自动填充</div>
          <div>⚠️其他功能不支持</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Ctrl + Z | Command + Z | 撤销 |
            | Ctrl + Y | Command + Shift + Z | 重做 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
