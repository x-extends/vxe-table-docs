<template>
  <div>
    <CodeLight path="grid/checkbox/reserve/Demo1" preview-path="/resource/docsImg/table_checkbox_reserve.gif">
      <template #tip>
        <vxe-tip status="primary" title="分页保留选中状态">
          <div>当使用数据分页与复选框多页选中时，可以通过 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="reserve" /> 启用，将不会自动清除勾选数据，如果清除，可以调用 <ApiLink name="grid" prop="clearCheckboxReserve" /> 方法手动清除已保留的选中数据</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/checkbox/reserve/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分页保留选中状态">
          <div>给分页的复选项赋值，支持给未知数据赋值，比如第二页之后的数据</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>未知数据只有主键，不存在具体数据，只有当加载过才会自动转成实际行数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
