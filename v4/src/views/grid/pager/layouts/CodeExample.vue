<template>
  <div>
    <CodeLight path="grid/pager/layouts/Demo1">
      <template #tip>
        <!--自定义布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPagerLayouts')">
          <div>通过 <ApiLink name="grid" prop="layouts" /> 来自定义分页布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
