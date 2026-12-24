<template>
  <div>
    <CodeLight path="grid/custom/multiTmpl/Demo1">
      <template #tip>
        <!--实现多模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomToMultiTmpl')">
          <div>通过插槽配合自定义模板，根据业务实现更复杂的自定义列，实现多模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/multiTmpl/Demo2">
      <template #tip>
        <!--实现多模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomMultiTmplD21')">
          <div>实现宽度调整，由于宽度是特殊属性，并不属于直接设置的逻辑，需要用到内部属性 column.renderWidth 来实现，可能存在兼容性风险</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomMultiTmplD22')">
          <div>由于用到了内部属性，因此可能会造成版本升级无法兼容性的风险</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
