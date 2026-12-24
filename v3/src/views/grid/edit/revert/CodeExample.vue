<template>
  <div>
    <CodeLight path="grid/edit/revert/Demo1">
      <template #tip>
        <!--还原数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRevert')">
          <div>设置 <ApiLink name="grid" prop="keep-source" /> 开启保持原始值状态，通过调用 <ApiLink name="grid" prop="revertData" /> 还原数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
