<template>
  <div>
    <CodeLight path="table/edit/fileList/Demo1">
      <template #tip>
        <!--实现附件列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditFileList')">
          <div>实现附件列表，可以通过调用 <ApiLink name="table" prop="readFile" /> 读取本地文件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
