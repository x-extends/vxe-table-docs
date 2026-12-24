<template>
  <div>
    <CodeLight path="grid/base/loadData/Demo1" preview-path="/resource/docsImg/table_base_load_data.gif">
      <template #tip>
        <!--加载数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseLoadData')">
          <div>数据是双向同步的，修改 <ApiLink name="table" prop="data" /> 就可以自动刷新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/loadData/Demo2">
      <template #tip>
        <!--加载数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseLoadDataD21')">
          <div>除了修改 <ApiLink name="table" prop="data" /> 之外，还可以通过调用 <ApiLink name="table" prop="loadData" /><ApiLink name="table" prop="reloadData" /> 方法刷新数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
