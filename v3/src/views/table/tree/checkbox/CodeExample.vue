<template>
  <div>
    <CodeLight path="table/tree/checkbox/Demo1">
      <template #tip>
        <!--复选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeCheckbox')">
          <div>树结构表格结合复选框实现多选，勾选父节点会自动关联子节点</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/checkbox/Demo2">
      <template #tip>
        <!--默认选-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeCheckboxD21')">
          <div>默认选中，通过指定 <ApiLink name="table" prop="checkRowKeys" /> 设置默认选中的行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/checkbox/Demo3">
      <template #tip>
        <!--父子节点不互相关联-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeCheckboxD31')">
          <div>通过 <ApiLink name="table" prop="checkStrictly" /> 设置父子节点不互相关联，默认不显示头部复选框，可以通过 checkbox-config={<ApiLink name="table" prop="showHeader" />} 设置允许全选/取消</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
