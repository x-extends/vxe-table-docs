<template>
  <div>
    <CodeLight path="grid/tree/seqMode/Demo1">
      <template #tip>
        <!--序号模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeSeqMode')">
          <div>树形结构默认的序号显示模式为层级序号，即按树节点的层级依次编号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/seqMode/Demo2">
      <template #tip>
        <!--序号模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeSeqModeD21')">
          <div>通过 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="seqMode" />='increasing' 设置为自增序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/seqMode/Demo3">
      <template #tip>
        <!--序号模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeSeqModeD31')">
          <div>通过 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="seqMode" />='fixed' 设置为固定序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
