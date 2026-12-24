<template>
  <div>
    <CodeLight path="grid/edit/remove/Demo1">
      <template #tip>
        <!--删除行数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRemove')">
          <div>调用 <ApiLink name="grid" prop="remove" /> 删除指定行数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
