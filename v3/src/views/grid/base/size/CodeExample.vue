<template>
  <div>
    <CodeLight path="grid/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseSize')">
          <div>通过设置 <ApiLink name="grid" prop="size" />="xlarge" 调整表格为超大尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/size/Demo2">
      <template #tip>
        <!--设置大小为 large-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSizeD21')">
          <div>通过设置 <ApiLink name="grid" prop="size" />="large" 调整表格为大尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/size/Demo3">
      <template #tip>
        <!--默认大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSizeD31')">
          <div>不设置 <ApiLink name="grid" prop="size" /> 时使用默认尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/size/Demo4">
      <template #tip>
        <!--设置大小为 medium-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSizeD41')">
          <div>通过设置 <ApiLink name="grid" prop="size" />="medium" 调整表格为中等尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/size/Demo5">
      <template #tip>
        <!--设置大小为 small-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSizeD51')">
          <div>通过设置 <ApiLink name="grid" prop="size" />="small" 调整表格为小尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/size/Demo6">
      <template #tip>
        <!--设置大小为 mini-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseSizeD61')">
          <div>通过设置 <ApiLink name="grid" prop="size" />="mini" 调整表格为迷你尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
