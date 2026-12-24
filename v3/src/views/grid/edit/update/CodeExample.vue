<template>
  <div>
    <CodeLight path="grid/edit/update/Demo1">
      <template #tip>
        <!--修改数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditUpdate')">
          <div>数据都是双向绑定的，修改后会自动同步</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
