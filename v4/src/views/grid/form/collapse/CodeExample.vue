<template>
  <div>
    <CodeLight path="grid/form/collapse/Demo1">
      <template #tip>
        <!--带折叠的查询表单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFormCollapse')">
          <div>通过给表单项设置 <ApiLink name="form-item" prop="folding" /> 属性默认是不显示的，设置 <ApiLink name="form-item" prop="collapse-node" /> 为折叠按钮的操作项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
