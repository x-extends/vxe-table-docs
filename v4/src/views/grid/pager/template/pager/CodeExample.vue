<template>
  <div>
    <CodeLight path="grid/pager/template/pager/Demo1">
      <template #tip>
        <!--自定义分页模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPagerTemplatePager')">
          <div>通过 <ApiLink name="grid" prop="pager" /> 插槽来自定义分页模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
