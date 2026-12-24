<template>
  <div>
    <CodeLight path="grid/custom/remoteFull/Demo1">
      <template #tip>
        <!--实现服务端保存与恢复-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomRemoteFull')">
          <div>通过自定义 updateStore 和 restoreStore 方法可以将服务端数据状态异步还原到本地，从而实现用户个性化设置服务端还原</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomRemoteFullD12')">
          <div>用户个性化记忆功能是根据表格 id 进行保存的，必须确保表格 <ApiLink name="grid" prop="id" /> 是整个全局唯一的，同时每一列必须设置唯一 <ApiLink name="grid" prop="field" /> 属性,如果是分组列头也一样，需确保是表格内唯一字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/remoteFull/Demo2">
      <template #tip>
        <!--实现服务端保存与恢复-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomRemoteFullD21')">
          <div>分组列头，支持任意跨层级拖拽后的保存状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
