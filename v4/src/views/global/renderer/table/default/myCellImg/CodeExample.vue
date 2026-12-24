<template>
  <div>
    <CodeLight path="global/renderer/table/default/myCellImg/Demo1" :extra-imports="['./DemoCellImg.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现单元格图片预览-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableDefaultMyImg')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myCellImg/Demo2" :extra-imports="['./DemoCellImg.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableDefaultMyCellImgD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
