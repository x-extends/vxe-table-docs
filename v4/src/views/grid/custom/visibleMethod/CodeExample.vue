<template>
  <div>
    <CodeLight path="grid/custom/visibleMethod/Demo1">
      <template #tip>
        <!--显示/隐藏操作列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomVisibleMethod')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="visibleMethod" /> 来控制是否将列显示个性化设置列表中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
