<template>
  <div>
    <CodeLight path="table/tree/line/showLine/Demo1">
      <template #tip>
        <!--连接线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeLineShowLine')">
          <div>树表格，通过配置 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="showLine" /> 属性来开启树节点连接线，<ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="showRootLine" /> 用于控制是否显示根节点连接线</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/line/showLine/Demo2">
      <template #tip>
        <!--单选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeLineShowLineD21')">
          <div>树节点使用单选列并与连接线同时展示的效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/line/showLine/Demo3">
      <template #tip>
        <!--复选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeLineShowLineD31')">
          <div>复选框列与树节点连接线同时使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
