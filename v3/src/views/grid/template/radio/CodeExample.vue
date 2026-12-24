<template>
  <div>
    <CodeLight path="grid/template/radio/Demo1">
      <template #tip>
        <!--自定义单选框模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplateRadio')">
          <div>单选框模板，使用插槽 <ApiLink name="column" prop="radio" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
