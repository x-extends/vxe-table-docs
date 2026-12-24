<template>
  <div>
    <CodeLight path="table/radio/checkMethod/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRadioCheckMethod')">
          <div>通过 <ApiLink name="table" prop="checkMethod" /> 方法控制 checkbox 是否允许用户手动勾选，如果被禁用，可以调用 <ApiLink name="table" prop="setRadioRow" /> 方法手动设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
