<template>
  <div>
    <CodeLight path="table/pager/layouts/Demo1">
      <template #tip>
        <!--自定义布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tablePagerLayouts')">
          <div>通过 <ApiLink name="pager" prop="layouts" />  来自定义分页布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
