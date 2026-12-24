<template>
  <div>
    <CodeLight path="table/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseSize')">
          <div>通过设置 <ApiLink name="table" prop="size" />="xlarge" 调整表格为超大尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo2">
      <template #tip>
        <!--大小为 large-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseSizeD21')">
          <div>通过设置 <ApiLink name="table" prop="size" />="large" 调整表格为大尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo3">
      <template #tip>
        <!--默认大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseSizeD31')">
          <div>不设置 <ApiLink name="table" prop="size" /> 时使用默认尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo4">
      <template #tip>
        <!--大小为 medium-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseSizeD41')">
          <div>通过设置 <ApiLink name="table" prop="size" />="medium" 调整表格为中等尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo5">
      <template #tip>
        <!--大小为 small-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseSizeD51')">
          <div>通过设置 <ApiLink name="table" prop="size" />="small" 调整表格为小尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/size/Demo6">
      <template #tip>
        <!--大小为 mini-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseSizeD61')">
          <div>通过设置 <ApiLink name="table" prop="size" />="mini" 调整表格为迷你尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
