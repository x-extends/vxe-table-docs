<template>
  <div>
    <CodeLight path="table/custom/maxHeight/Demo1">
      <template #tip>
        <!--弹出层展示模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomMaxHeight')">
          <div>在表格设置高度或最小高度的情况下个性化设置弹出层默认内部模式（自适应表格高度），表格多高就最大多高；未设置高度情况下默认外部模式（不跟随表格高度）</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <!-- <CodeLight path="table/custom/maxHeight/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹出层展示模式">
          <div>强制渲染弹出层为内部模式，可以通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="popupOptions" />.<ApiLink name="table" prop="mode" /> 来强制指定内部和外部展示</div>
        </vxe-tip>
      </template>
    </CodeLight> -->

    <CodeLight path="table/custom/maxHeight/Demo3">
      <template #tip>
        <!--弹出层展示模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomMaxHeightD31')">
          <div>强制渲染弹出层为外部模式，可以通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="popupOptions" />.<ApiLink name="table" prop="transfer" /> 来设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
