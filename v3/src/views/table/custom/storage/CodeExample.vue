<template>
  <div>
    <CodeLight path="table/custom/storage/Demo1">
      <template #tip>
        <!--本地保存列设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomStorage')">
          <div>通过设置唯一 <ApiLink name="table" prop="id" /> 和 <ApiLink name="table" prop="storage" /> 启用个性化设置本地储存功能</div>
        </vxe-tip>
        <!--本地保存列设置注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableCustomStorageD12')">
          <div>用户个性化记忆功能是根据表格 id 进行保存的，必须确保表格 <ApiLink name="table" prop="id" /> 是整个全局唯一的，同时每一列必须设置唯一 <ApiLink name="table" prop="field" /> 属性,如果是分组列头也一样，需确保是表格内唯一字段名</div>
        </vxe-tip>
        <!--个性化记忆支持项-->
        <vxe-tip status="success" :title="$t('app.compTips.tableCustomStorageD13')">
          <div>用户个性化记忆功能 <ApiLink name="table" prop="store-options" /> 配置项支持：列宽、列排序、冻结列、显示隐藏、聚合分组、聚合函数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/storage/Demo2">
      <template #tip>
        <!--分组列头-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomStorageD21')">
          <div>分组列头，支持任意跨层级拖拽后的保存状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
