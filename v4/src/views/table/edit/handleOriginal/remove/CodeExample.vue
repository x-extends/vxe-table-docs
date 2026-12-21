<template>
  <div>
    <CodeLight path="table/edit/handleOriginal/remove/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="删除">
          <div>直接对数据进行操作，可以保持数据同步</div>
        </vxe-tip>
        <vxe-tip status="error" title="放弃内部 CRUD 管理器">
          <div>放弃内部 CRUD 管理器，自行操作数据源，CRUD 管理器 内部的相关方法不可使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/handleOriginal/remove/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="删除">
          <div>树结构下直接移除原数据，节点及其子节点会同步从数据源中移除</div>
        </vxe-tip>
        <vxe-tip status="error" title="放弃内部 CRUD 管理器">
          <div>放弃内部 CRUD 管理器，自行操作数据源，CRUD 管理器 内部的相关方法不可使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
