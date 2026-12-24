<template>
  <div>
    <CodeLight path="table/custom/visibleMethod/Demo1">
      <template #tip>
        <!--显示/隐藏操作列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomVisibleMethod')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="visibleMethod" /> 来控制是否将列显示个性化设置表中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
