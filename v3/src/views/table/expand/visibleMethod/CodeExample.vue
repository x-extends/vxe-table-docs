<template>
  <div>
    <CodeLight path="table/expand/visibleMethod/Demo1">
      <template #tip>
        <!--展开按钮的显示隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExpandVisibleMethod')">
          <div>通过配置 <ApiLink name="table" prop="expand-config" />={<ApiLink name="table" prop="visibleMethod" />} 方法控制展开是否是否允许显示，禁用后可以通过手动调用方式展开与关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
