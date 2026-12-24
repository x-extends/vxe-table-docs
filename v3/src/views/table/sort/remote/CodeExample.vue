<template>
  <div>
    <CodeLight path="table/sort/remote/Demo1" preview-path="/resource/docsImg/table_sort_remote.gif">
      <template #tip>
        <!--服务端排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortRemote')">
          <div>配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="remote" /> 和 <ApiLink name="table" prop="sort-change" /> 事件，实现服务端排序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
