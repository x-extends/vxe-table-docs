<template>
  <div>
    <CodeLight path="grid/customEdit/mixing/valid/Demo1">
      <template #tip>
        <!--数据校验-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomEditMixingValid')">
          <div>设置为多行校验模式，通过设置 <ApiLink name="grid" prop="valid-config" />.<ApiLink name="grid" prop="msgMode" />='full' 设置为同时多个错误提示模式，调用 fullValidate 方法校验，用法是一样的。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomEditMixingValidD12')">
          <div>使用自定义渲染需要配合 <ApiLink name="grid" prop="updateStatus" /> 方法使用，在对应单元格的值发生改变时调用更新校验状态。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/customEdit/mixing/valid/Demo2">
      <template #tip>
        <!--禁用指定行编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomEditMixingValidD21')">
          <div>禁用指定行编辑，并在自定义编辑插槽中配合 <ApiLink name="grid" prop="updateStatus" /> 实现数据校验</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
