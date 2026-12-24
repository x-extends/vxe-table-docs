<template>
  <div>
    <CodeLight path="global/commands/date-picker/base/Demo1" :extra-imports="['./demo1.date-picker.commands.ts']">
      <template #tip>
        <!--快捷按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalCommandsDatePickerBase')">
          <div>演示 <ApiLink name="date-picker" /> 的DatePicker 使用方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
