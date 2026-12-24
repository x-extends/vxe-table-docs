<template>
  <div>
    <CodeLight path="grid/edit/handleOriginal/remove/Demo1">
      <template #tip>
        <!--删除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditHandleOriginalRemove')">
          <div>直接对数据进行操作，可以保持数据同步</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditHandleOriginalRemoveD12')">
          <div>放弃内部 CRUD 管理器，自行操作数据源，CRUD 管理器内部的相关方法不可使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/handleOriginal/remove/Demo2">
      <template #tip>
        <!--树节点同步移除数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditHandleOriginalRemoveD21')">
          <div>树结构下直接移除原数据，节点及其子节点会同步从数据源中移除</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditHandleOriginalRemoveD22')">
          <div>放弃内部 CRUD 管理器，自行操作数据源，CRUD 管理器 内部的相关方法不可使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
