<template>
  <div>
    <CodeLight path="table/validate/autoClear/Demo1">
      <template #tip>
        <!--自动清除校验-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateAutoClear')">
          <div>当点击表格之外时，默认会自动清除校验状态，可以通过 autoClear 关闭自动清除校验状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
