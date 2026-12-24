<template>
  <div>
    <CodeLight path="grid/rowGroup/mode/Demo1">
      <template #tip>
        <!--展示方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupGroupMode')">
          <div>默认是参数 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="mode" />=default 是自动根据分组字段按层级展示分组</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/mode/Demo2">
      <template #tip>
        <!--展示方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupModeD21')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="mode" />=column 设置为自动根据分组字段所对应的列来展示层级关系</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridRowGroupModeD22')">
          <div>该方式不需要指定 <ApiLink name="column" prop="row-group-node" />，会自动根据分组字段来展示层级关系</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/mode/Demo3">
      <template #tip>
        <!--展示方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupModeD31')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="mode" />=combined 设置将多个分组字段合并为一组进行展示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
