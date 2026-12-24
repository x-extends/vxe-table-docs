<template>
  <div>
    <CodeLight path="table/checkbox/visibleMethod/Demo1">
      <template #tip>
        <!--显示隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCheckboxVisibleMethod')">
          <div>通过 <ApiLink name="table" prop="visibleMethod" /> 是否显示复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
