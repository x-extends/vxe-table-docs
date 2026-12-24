<template>
  <div>
    <CodeLight path="grid/keyboard/enterAppend/Demo1" preview-path="/resource/docsImg/table_keyboard_enter_append.gif">
      <template #tip>
        <!--回车自动新增一行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridKeyboardEnterAppend')">
          <div>通过 <ApiLink name="grid" prop="keyboard-config" />.<ApiLink name="grid" prop="isLastEnterAppendRow" /> 设置当活动单元格处于最后一行时，按回车键自动在表尾新增一行</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Enter | 取消编辑并移动到当前活动单元格下面的单元格，当处于最后一行时，自动新增一行 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
