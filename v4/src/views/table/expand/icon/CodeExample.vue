<template>
  <div>
    <CodeLight path="table/expand/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExpandIcon')">
          <div>通过 <ApiLink name="table" prop="expand-config" /> 的 <code>iconOpen</code>、<code>iconClose</code> 自定义展开/收起图标，支持局部替换或全局替换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
