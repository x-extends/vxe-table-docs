<template>
  <div>
    <CodeLight path="table/radio/template/Demo1" title="自定义插槽模板">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRadioTemplate')">
          <div>使用插槽 <ApiLink name="column" prop="radio" /> 来自定义模板，例如换成自定义的图标并使用自带功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
