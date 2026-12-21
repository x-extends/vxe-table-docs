<template>
  <div>
    <CodeLight path="grid/base/radio/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单选框">
          <div>单选表格，用户手动选中时会触发事件 <ApiLink name="grid" prop="radio-change" />，还通过 <ApiLink name="grid" prop="highlight" /> 设置高亮选中行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/radio/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="单选框">
          <div>默认选中，通过指定 <ApiLink name="grid" prop="checkRowKey" /> 设置默认选中的行，指定默认值需要有 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="keyField" /></div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>默认行为只会在 reload 之后触发一次</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/radio/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="单选框">
          <div>严格模式，单选的默认行为是不允许取消的，可以通过设置 <ApiLink name="grid" prop="radio-config" />.<ApiLink name="grid" prop="strict" />=false 允许取消</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/radio/Demo5">
      <template #tip>
        <vxe-tip status="primary" title="两种方式混合使用">
          <div>单选框列可通过 <code>type="radio"</code> 结合 <ApiLink name="grid" prop="radio-config" />.<ApiLink name="grid" prop="labelField" /> 在单选框内直接显示字段内容，并配合 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="isCurrent" /> 高亮当前行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/radio/Demo6">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>通过 <ApiLink name="grid" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
