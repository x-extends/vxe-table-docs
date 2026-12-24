<template>
  <div>
    <CodeLight path="grid/other/fileList/Demo1">
      <template #tip>
        <!--实现上传文件列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherFileList')">
          <div>通过 <code>VxeUI.readFile</code> 选择本地文件，并在表格中展示文件列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
