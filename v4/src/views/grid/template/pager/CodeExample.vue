<template>
  <div>
    <CodeLight path="grid/template/pager/Demo1">
      <template #tip>
        <!--自定义分页模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplatePager')">
          <div>分页模板，使用插槽 pager 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
