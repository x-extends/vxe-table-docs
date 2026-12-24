<template>
  <div>
    <CodeLight path="table/custom/remote/Demo1">
      <template #tip>
        <!--自定义服务端保存-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomRemote')">
          <div>通过自定义 <ApiLink name="table" prop="updateStore" /> 方法可以将数据状态保存到本地或者服务端，从而实现用户个性化设置服务端保存</div>
        </vxe-tip>
        <!--自定义服务端保存注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableCustomRemoteD12')">
          <div>用户个性化记忆功能是根据表格 id 进行保存的，必须确保表格 <ApiLink name="table" prop="id" /> 是整个全局唯一的，同时每一列必须设置唯一 <ApiLink name="table" prop="field" /> 属性,如果是分组列头也一样，需确保是表格内唯一字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/remote/Demo2">
      <template #tip>
        <!--分组列头-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomRemoteD21')">
          <div>分组列头，支持任意跨层级拖拽后的保存状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
