<template>
  <div>
    <CodeLight path="grid/keyboard/edit/Demo1" preview-path="/resource/docsImg/table_keyboard_edit.gif">
      <template #tip>
        <!--可编辑按键操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridKeyboardEdit')">
          <div>通过键盘按键操作单元格编辑，如方向键移动、回车确认、Esc 取消</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Arrow Up ↑ | 移动到当前活动单元格上面的单元格 |
            | Arrow Down ↓ | 移动到当前活动单元格下面的单元格 |
            | Arrow Left ← | 移动到当前活动单元格左边的单元格 |
            | Arrow Right → | 移动到当前活动单元格右边的单元格 |
            | Tab | 移动到当前选中或活动单元格的右侧单元格，如果到最后一列且存在下一行，则从下一行开始移动 |
            | Tab + Shift | 移动到当前选中或活动单元格的左侧单元格，如果到第一列且存在上一行，则从上一行开始移动 |
            | Spacebar | 翻页滚动，如果可编辑则进入编辑，如果单元格是复选框或单选框则切换勾选状态 |
            | Enter | 取消编辑并移动到当前活动单元格下面的单元格 |
            | Delete | 清空内容 |
            | Backspace | 清空内容并激活选中单元格为编辑状态 |
            | F2 | 激活单元格编辑 |
            | Esc | 取消单元格编辑 |
            | Page Up | 向上翻页滚动 |
            | Page Down | 向下翻页滚动 |
            | Home | 滚动到顶部 |
            | End | 滚动到底部 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
