<template>
  <div>
    <CodeLight path="grid/base/selection/Demo1">
      <template #tip>
        <!--复选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseSelection')">
          <div>多选表格，用户手动勾选时会触发事件 <ApiLink name="grid" prop="checkbox-change" /></div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/selection/Demo5">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSelectionD21')">
          <div>通过配置 <ApiLink name="grid" prop="trigger" />=row 设置触发方式，点击行可勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/selection/Demo6">
      <template #tip>
        <!--复选框-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSelectionD31')">
          <div>默认选中，通过指定 <ApiLink name="grid" prop="checkRowKeys" /> 设置默认选中的行，指定默认值需要有 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="keyField" /></div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridBaseSelectionD32')">
          <div>默认行为只会在 reload 之后触发一次</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/selection/Demo7">
      <template #tip>
        <!--复选框-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSelectionD41')">
          <div>通过 <ApiLink name="grid" prop="setCheckboxRow" /> 与 <ApiLink name="grid" prop="clearCheckboxRow" /> 批量设置或清除所有行选中状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/selection/Demo8">
      <template #tip>
        <!--多选可单选同时使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSelectionD51')">
          <div>在同一表格中同时使用 <code>type="checkbox"</code> 与 <code>type="radio"</code> 两种列类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
