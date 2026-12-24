<template>
  <div>
    <CodeLight path="grid/tree/group/Demo1">
      <template #tip>
        <!--数据分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeGroup')">
          <div>将平级列表数据转换为树结构，按指定字段动态分组展示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/group/Demo2">
      <template #tip>
        <!--不显示分组字段-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeGroupD21')">
          <div>分组后动态移除被分组字段所在的列，不显示分组字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
