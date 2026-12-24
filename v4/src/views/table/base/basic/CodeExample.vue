<template>
  <div>
    <CodeLight path="table/base/basic/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseBasic')">
          <div>通过 <ApiLink name="table" prop="data" /> 设置数据源，配合 <ApiLink name="column" prop="field" /> 定义列字段即可渲染基础表格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
