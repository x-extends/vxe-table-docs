<template>
  <div>
    <CodeLight path="table/tree/seqMode/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="序号">
          <div>树形结构默认的序号是按层级显示的，如 1、1.1、1.2</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/seqMode/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自增序号">
          <div>通过 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="seqMode" />='increasing' 设置为自增序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/seqMode/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="固定序号">
          <div>通过 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="seqMode" />='fixed' 设置为固定序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
