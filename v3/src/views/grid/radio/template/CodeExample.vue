<template>
  <div>
    <CodeLight path="grid/radio/template/Demo1">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRadioTemplate')">
          <div>使用插槽 <ApiLink name="column" prop="radio" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
