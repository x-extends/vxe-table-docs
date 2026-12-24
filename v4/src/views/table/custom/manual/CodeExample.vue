<template>
  <div>
    <CodeLight path="table/custom/manual/Demo1">
      <template #tip>
        <!--实现显示/隐藏列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomManual')">
          <div>实现手动控制列的显示/隐藏，通过修改列对象的 visible 属性</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
