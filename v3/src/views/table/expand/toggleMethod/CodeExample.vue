<template>
  <div>
    <CodeLight path="table/expand/toggleMethod/Demo1">
      <template #tip>
        <!--展开与关闭的控制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExpandToggleMethod')">
          <div>通过配置 <ApiLink name="table" prop="expand-config" />={<ApiLink name="table" prop="visibleMethod" />} 方法来控制是否允许被展开或者关闭。可以某些情况下禁止展开或者禁止关闭时可能会用到</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
