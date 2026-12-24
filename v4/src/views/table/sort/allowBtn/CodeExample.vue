<template>
  <div>
    <CodeLight path="table/sort/allowBtn/Demo1">
      <template #tip>
        <!--按钮控制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortAllowBtn')">
          <div>通过配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="allowBtn" /> 可以设置是否允许点击图标按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
