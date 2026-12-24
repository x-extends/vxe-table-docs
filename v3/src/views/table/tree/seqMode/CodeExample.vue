<template>
  <div>
    <CodeLight path="table/tree/seqMode/Demo1">
      <template #tip>
        <!--序号模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeSeqMode')">
          <div>树形结构默认的序号是按层级显示的，如 1、1.1、1.2</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/seqMode/Demo2">
      <template #tip>
        <!--自增序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeSeqModeD21')">
          <div>通过 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="seqMode" />='increasing' 设置为自增序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/seqMode/Demo3">
      <template #tip>
        <!--固定序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeSeqModeD31')">
          <div>通过 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="seqMode" />='fixed' 设置为固定序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
