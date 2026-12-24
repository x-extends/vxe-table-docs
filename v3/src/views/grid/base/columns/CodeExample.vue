<template>
  <div>
    <CodeLight path="grid/base/columns/Demo1">
      <template #tip>
        <!--列配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseColumns')">
          <div>表格列 <ApiLink name="grid" prop="columns" /> 和数据 <ApiLink name="grid" prop="data" /> 都是双向同步，改变对应的属性即可更新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/columns/Demo2">
      <template #tip>
        <!--增加、删除列配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseColumnsD21')">
          <div>动态向 <ApiLink name="grid" prop="columns" /> 中增加或删除列配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
