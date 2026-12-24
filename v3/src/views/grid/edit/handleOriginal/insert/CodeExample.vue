<template>
  <div>
    <CodeLight path="grid/edit/handleOriginal/insert/Demo1">
      <template #tip>
        <!--新增-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditHandleOriginalInsert')">
          <div>直接对数据进行操作，可以保持数据同步。如果需要自动创建列自动，可以通过调用 <ApiLink name="grid" prop="createRow" /> 创建行对象，需要注意 <ApiLink name="table" prop="setEditRow" /> 默认是不会自动聚焦的，如果需要自动聚焦需要指定字段</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditHandleOriginalInsertD12')">
          <div>放弃内部 CRUD 管理器，自行操作数据源，CRUD 管理器内部的相关方法不可使用；</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
