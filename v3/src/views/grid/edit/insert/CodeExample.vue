<template>
  <div>
    <CodeLight path="grid/edit/insert/Demo1">
      <template #tip>
        <!--插入临时数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditInsert')">
          <div>调用 <ApiLink name="grid" prop="insert" />、<ApiLink name="grid" prop="insertAt" /> 函数插入临时数据，还可以通过 <ApiLink name="grid" prop="icon" /> 自定义编辑状态的图标</div>
        </vxe-tip>
        <!--两种编辑方式二选一-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditInsertD12')">
          <div>两种方式二选一</div>
          <div>1.直接使用内置的 CRUD 管理器进行增删改，不能操作数据源</div>
          <div>2.自行操作数据源，不能使用内置的函数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
