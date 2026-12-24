<template>
  <div>
    <CodeLight path="grid/rowGroup/template/groupContent/Demo1">
      <template #tip>
        <!--自定义分组列内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupTemplateGroupContent')">
          <div>通过 group-content 来自定义分组内容模版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
