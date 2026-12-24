<template>
  <div>
    <CodeLight path="grid/sort/remote/Demo1" preview-path="/resource/docsImg/table_sort_remote.gif">
      <template #tip>
        <!--服务端排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortRemote')">
          <div>配置 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="remote" /> 和 <ApiLink name="grid" prop="sort-change" /> 事件，实现服务端排序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
