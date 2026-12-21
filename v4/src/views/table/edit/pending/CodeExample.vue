<template>
  <div>
    <CodeLight path="table/edit/pending/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="标记为删除行">
          <div>通过 <ApiLink name="table" prop="setPendingRow" /> 将行标记为待删除状态，并通过 <ApiLink name="table" prop="getPendingRecords" /> 获取</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
