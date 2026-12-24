<template>
  <div>
    <CodeLight path="grid/proxy/manualSave/Demo1">
      <template #tip>
        <!--手动调用 - 增删改查-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyManualSave')">
          <div>当需要对细节逻辑灵活的进行详细控制时，比如手动调用删除已选行列表，通过调用提交代理 <ApiLink name="grid" prop="commitProxy" />(code) 方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
