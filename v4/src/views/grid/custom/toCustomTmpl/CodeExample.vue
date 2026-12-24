<template>
  <div>
    <CodeLight path="grid/custom/toCustomTmpl/Demo1">
      <template #tip>
        <!--自定义实现用户列设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomToCustomTmpl')">
          <div>通过调用方法 <ApiLink name="grid" prop="getCustomStoreData" /> 获取当前个性化数据，调用方法 <ApiLink name="grid" prop="setCustomStoreData" /> 可以重新初始化设置个性化数据，对于需要自定义实现或者用户个性化模板多套时可能会用到</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
