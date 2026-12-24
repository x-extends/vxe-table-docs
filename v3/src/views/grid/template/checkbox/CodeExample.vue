<template>
  <div>
    <CodeLight path="grid/template/checkbox/Demo1">
      <template #tip>
        <!--自定义复选框模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplateCheckbox')">
          <div>复选框模板，使用插槽 <ApiLink name="column" prop="checkbox" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/checkbox/Demo2">
      <template #tip>
        <!--自定义复选框模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTemplateCheckboxD21')">
          <div>使用 JSX <ApiLink name="column" prop="checkbox" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/checkbox/Demo3">
      <template #tip>
        <!--自定义复选框模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTemplateCheckboxD31')">
          <div>放弃内置复选框功能，通过插槽自行实现勾选逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
