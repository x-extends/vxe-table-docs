<template>
  <div>
    <CodeLight path="global/commands/date-range-picker/base/Demo1" :extra-imports="['./demo1.date-range-picker.commands.ts']">
      <template #tip>
        <!--快捷按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalCommandsDateRangePickerBase')">
          <div>演示 <ApiLink name="date-range-picker" /> 的DatePicker 使用方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
