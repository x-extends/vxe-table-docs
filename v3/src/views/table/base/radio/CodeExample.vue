<template>
  <div>
    <CodeLight path="table/base/radio/Demo1">
      <template #tip>
        <!--单选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseRadio')">
          <div>单选表格，用户手动选中时会触发事件 <ApiLink name="table" prop="radio-change" />，还通过 <ApiLink name="table" prop="highlight" /> 设置高亮选中行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/radio/Demo3">
      <template #tip>
        <!--默认选中-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseRadioD21')">
          <div>默认选中，通过指定 <ApiLink name="table" prop="checkRowKey" /> 设置默认选中的行，指定默认值需要有 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="keyField" /></div>
        </vxe-tip>
        <!--单选框注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableBaseRadioD22')">
          <div>默认行为只会在 reload 之后触发一次</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/radio/Demo4">
      <template #tip>
        <!--严格模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseRadioD31')">
          <div>严格模式，单选的默认行为是不允许取消的，可以通过设置 <ApiLink name="table" prop="radio-config" />.<ApiLink name="table" prop="strict" />=false 允许取消</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/radio/Demo5">
      <template #tip>
        <!--两种方式混合使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseRadioD41')">
          <div>单选框列可通过 <code>type="radio"</code> 结合 <ApiLink name="table" prop="radio-config" />.<ApiLink name="table" prop="labelField" /> 在单选框内直接显示字段内容，并配合 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="isCurrent" /> 高亮当前行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/radio/Demo6">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseRadioD51')">
          <div>通过 <ApiLink name="table" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
